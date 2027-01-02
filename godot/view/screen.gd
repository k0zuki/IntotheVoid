class_name Screen
extends CanvasLayer
## Bars, panels and questions. Shows the state of the game and passes on what the
## player presses. It is built anew after every change, so it can never lag behind.

const TOOLS := [
	["pier", "Pier", "2 iron"], ["floor", "Floor", "2 iron a slot"], ["bridge", "Bridge", "3 iron"],
	["stair", "Stair", "3 iron"], ["lift", "Lift", "12 iron"], ["street", "New street", ""],
	["part", "Added part", "10 iron"], ["room", "Side room", "10 iron"],
	["move", "Move", "free"], ["take", "Take out", ""]]

## A lit building, small, for the buttons.
class HousePicture extends Control:
	var key := ""
	func _draw() -> void:
		var a: Dictionary = CityView.art().buildings[key]
		var fit := minf(size.x / a.size[0], size.y / a.size[1]) / CityView.FINE
		draw_set_transform(Vector2((size.x - a.size[0] * CityView.FINE * fit) / 2, size.y), 0, Vector2.ONE * fit)
		for k: String in ["shell", "windows", "door", "work-light", "mechanism"]:
			CityView._crop(self, a.layers[k], Vector2(0, -a.size[1] * CityView.FINE), Color(1.25, 1.22, 1.15))


var game: Main
var _root: Control
var _tip: PanelContainer
var _tip_label: Label


func _init(g: Main) -> void:
	game = g


func _ready() -> void:
	_root = _full(Control.new())
	_root.theme = Look.theme()
	add_child(_root)
	_tip = PanelContainer.new()
	_tip.theme = Look.theme()
	_tip.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.95), Look.EDGE, 7))
	_tip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_tip_label = Look.label("", 17, Look.CREAM, true)
	_tip.add_child(_tip_label)
	_tip.hide()
	add_child(_tip)


func _full(c: Control) -> Control:
	c.set_anchors_preset(Control.PRESET_FULL_RECT)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c


func refresh() -> void:
	for n in _root.get_children():
		_root.remove_child(n)
		n.queue_free()
	if game.view_only:
		return
	if game.at_title:
		_title()
		return
	_top_bar()
	if game.plan:
		_build_dock()
	else:
		_dock()
		if game.chosen:
			_building_panel(game.city.layout.building(game.chosen))
		if game.report:
			_report()
	if game.menu_open:
		_menu()
	elif game.city.fallen:
		_fallen()
	elif not game.city.newcomer.is_empty():
		_newcomer()
	elif game.looked_at >= 0 and game.looked_at < game.city.people.size():
		_person(game.city.people[game.looked_at])


## Words beside the mouse while something is in the hand.
func point(text: String, where: Vector2, wrong: bool) -> void:
	_tip.visible = text != ""
	if text == "":
		return
	_tip_label.text = text
	_tip_label.add_theme_color_override("font_color", Look.BAD if wrong else Look.CREAM)
	_tip.reset_size()
	var size := _root.size
	_tip.position = Vector2(minf(where.x + 20, size.x - _tip.size.x - 8), maxf(where.y - _tip.size.y - 14, 70))


func _panel(content: Control, preset: int, offset: Vector2, pad := 14) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.94), Look.EDGE, pad))
	p.add_child(content)
	_root.add_child(p)
	p.set_anchors_and_offsets_preset(preset, Control.PRESET_MODE_MINSIZE)
	p.grow_horizontal = Control.GROW_DIRECTION_BEGIN if preset == Control.PRESET_TOP_RIGHT else Control.GROW_DIRECTION_END
	p.position += offset
	return p


# --- The bar above ---

func _top_bar() -> void:
	var c := game.city
	var f := c.forecast() if not game.plan else {}
	var bar := PanelContainer.new()
	bar.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.92), Color.TRANSPARENT, 9))
	bar.set_anchors_preset(Control.PRESET_TOP_WIDE)
	var things: Array = [Look.label("Shift %d" % c.shift, 27, Look.GOLD, false, true), _gap(8)]
	var food_change: int = f.food - c.mouths() * Numbers.all().meal * 10 if f else 0
	things.append(_amount("Food", c.stock("food"), Look.signed(food_change) if f else "", food_change < 0,
		"Every building with people in it eats %d food in the evening." % Numbers.all().meal))
	things.append(_amount("Iron", c.stock("iron"), Look.signed(f.iron) if f else "", false, "Pays for everything you build."))
	things.append(_amount("Lore", c.lore, "", false, "Mends masks, and later pays for lessons and for the Workshop."))
	var free := c.crews_free()
	things.append(_amount("Crews free", free, "of %d" % c.crews(), false,
		"Every building brings one crew once it has a way to the street. Click a building to give it work."))
	things.append(Look.space())
	things.append(_meter("Danger", c.danger, 100, Color("b9a7d8"),
		"Everything makes %d percent less food and iron. Each new building adds 2. The clouds rise with it." % c.danger))
	things.append(_meter("Purpose", c.purpose, 10, Look.GOLD,
		"Without expeditions nothing could fill it again, so in this version it stands still."))
	things.append(Look.button("Menu", game.toggle_menu))
	bar.add_child(Look.row(things, 22))
	_root.add_child(bar)


func _gap(w: int) -> Control:
	var c := Control.new()
	c.custom_minimum_size.x = w
	return c


func _amount(called: String, value: int, change: String, low: bool, tip: String) -> Control:
	var r := Look.row([Look.label(called, 17, Look.DIM), Look.label(str(value), 23, Look.CREAM, true)], 7)
	if change:
		r.add_child(Look.label(change, 17, Look.BAD if low else Look.GOOD if change[0] == "+" else Look.DIM, true))
	r.tooltip_text = tip
	r.mouse_filter = Control.MOUSE_FILTER_PASS
	return r


func _meter(called: String, value: int, most: int, color: Color, tip: String) -> Control:
	var bar := ProgressBar.new()
	bar.custom_minimum_size = Vector2(130, 12)
	bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	bar.show_percentage = false
	bar.max_value = most
	bar.value = value
	bar.add_theme_stylebox_override("background", Look.box(Look.STONE, Look.EDGE, 0))
	bar.add_theme_stylebox_override("fill", Look.box(color, Color.TRANSPARENT, 0))
	bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var r := Look.row([Look.label(called, 17, Look.DIM), bar, Look.label(str(value), 20, Look.CREAM, true)], 8)
	r.tooltip_text = tip
	r.mouse_filter = Control.MOUSE_FILTER_PASS
	return r


# --- The bar below ---

func _dock_panel(content: Control) -> void:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.92), Color.TRANSPARENT, 10))
	p.add_child(content)
	p.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	p.grow_vertical = Control.GROW_DIRECTION_BEGIN
	_root.add_child(p)


func _dock() -> void:
	var c := game.city
	var build := Look.button("Build", game.open_plan, not c.fallen, "Draw a whole plan, then pay once. (B)", 24)
	build.custom_minimum_size = Vector2(150, 64)
	build.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var people := Look.row([], 6)
	for i: int in Numbers.all().places:
		people.add_child(_place(i))
	var end := Look.golden(Look.button("End the shift", game.end_shift, not c.fallen and c.newcomer.is_empty(), "Everybody works, then everybody eats. (Space)", 24))
	end.custom_minimum_size = Vector2(190, 64)
	var idle := ""
	if c.crews_free() > 0:
		idle = "%d crew%s without work" % [c.crews_free(), "" if c.crews_free() == 1 else "s"]
	var idle_label := Look.label(idle, 16, Look.BAD)
	idle_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var right := Look.column([end, idle_label], 4)
	right.alignment = BoxContainer.ALIGNMENT_CENTER
	right.custom_minimum_size.x = 200
	_dock_panel(Look.row([build, Look.space(), people, Look.space(), right], 16))


## One of the four places for specialists.
func _place(i: int) -> Control:
	var c := game.city
	if i >= c.people.size():
		var making := ""
		if i == c.people.size():
			for b: Dictionary in c.layout.buildings:
				if b.work.has("new"):
					making = "%d of %d shifts" % [b.work["new"].done, Numbers.all().jobs["new"].shifts]
		var empty := Look.column([Look.label("Free place", 17, Look.DIM), Look.label(making, 16, Look.GOLD)], 2)
		empty.alignment = BoxContainer.ALIGNMENT_CENTER
		empty.custom_minimum_size = Vector2(170, 124)
		return empty
	var who: Dictionary = c.people[i]
	var b := Look.button("", game.look_at_person.bind(i), true, _looks(who))
	b.add_theme_stylebox_override("normal", Look.box(Color(Look.STONE, 0.4), Color.TRANSPARENT, 4))
	b.custom_minimum_size = Vector2(190, 124)
	var words := Look.column([Look.label(who.name, 21, Look.CREAM, false, true), Look.label(Akhu.specialty(who), 16, Look.GOLD)], 0)
	words.alignment = BoxContainer.ALIGNMENT_CENTER
	var inside := Look.row([Figure.of(who, 112), words], 0)
	b.add_child(inside)
	inside.set_anchors_preset(Control.PRESET_FULL_RECT)
	return b


static func _looks(who: Dictionary) -> String:
	return "%s and %s · %s mask · %s in %s · carries %s" % [Akhu.BODY[who.body], Akhu.TALL[who.height],
		Akhu.MASK[who.mask], Akhu.OUTFIT[who.outfit], Akhu.DYE[who.dye].to_lower(), Akhu.TOOL[who.tool].to_lower()]


# --- Building ---

func _build_dock() -> void:
	var plan := game.plan
	var houses := Look.row([], 6)
	for type: String in Numbers.all().buildings:
		houses.add_child(_house_button(type))
	var tools := GridContainer.new()
	tools.columns = 5
	tools.add_theme_constant_override("h_separation", 6)
	tools.add_theme_constant_override("v_separation", 6)
	for t: Array in TOOLS:
		var price: String = t[2]
		if t[0] == "street":
			price = "%d or %d iron" % [Layout.street_price(plan.now.west), Layout.street_price(plan.now.east)]
			if plan.now.west == plan.now.east:
				price = "%d iron" % Layout.street_price(plan.now.west)
		var b := Look.button(t[1] + ("\n" + price if price else ""), game.take_tool.bind(t[0], ""), true, "", 16)
		b.toggle_mode = true
		b.button_pressed = game.hand.tool == t[0]
		b.custom_minimum_size = Vector2(104, 56)
		tools.add_child(b)
	var iron := plan.iron()
	var have := game.city.stock("iron")
	var short := iron > have
	var words := "%d iron" % iron
	if iron < 0:
		words = "%d iron back" % -iron
	var sum := Look.column([
		Look.label(words, 24, Look.BAD if short else Look.CREAM, true),
		Look.label("You have %d" % have if not short else "You have only %d" % have, 16, Look.BAD if short else Look.DIM),
		Look.label("+%d Danger" % plan.danger() if plan.danger() else "", 16, Color("b9a7d8"))], 0)
	sum.custom_minimum_size.x = 112
	var confirm := Look.golden(Look.button("Build it", game.confirm_plan, plan.changed() and not short, "Pays the whole sum once. (Enter)", 21))
	var undo := Look.button("Undo", game.undo, plan.changed(), "Takes back the last stroke. (Ctrl+Z)", 17)
	var away := Look.button("Close" if not plan.changed() else "Discard", game.close_plan, true, "The city stays as it was. (Esc)", 17)
	var ends := Look.column([confirm, Look.row([undo, away], 6)], 6)
	for b: Button in [confirm, undo, away]:
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	ends.custom_minimum_size.x = 160
	ends.alignment = BoxContainer.ALIGNMENT_CENTER
	sum.alignment = BoxContainer.ALIGNMENT_CENTER
	var hint := Look.label(game.hand.hint() if game.hand.tool else "Choose what to draw. Build from below: first piers, then floor, then the building.", 17, Look.GOLD)
	_dock_panel(Look.column([hint, Look.row([houses, Look.space(), tools, Look.space(), sum, ends], 12)], 6))


func _house_button(type: String) -> Button:
	var n := Numbers.building(type)
	var already := game.plan.now.count(type)
	var b := Look.button("", game.take_tool.bind("building", type), true,
		"%s. %d slots wide, %d high.%s" % [n.does, n.w, n.h, " It waits for expeditions." if n.get("waits") else ""])
	b.toggle_mode = true
	b.button_pressed = game.hand.tool == "building" and game.hand.type == type
	b.custom_minimum_size = Vector2(104, 118)
	var pic := HousePicture.new()
	pic.key = "%s-%s" % [type, game.plan.next_variant(type)]
	pic.custom_minimum_size = Vector2(100, 66)
	pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var name_label := Look.label(n.name, 16, Look.CREAM, true)
	var price := Look.label("%d iron" % Layout.building_price(type, already), 15, Look.DIM)
	for l: Label in [name_label, price]:
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var inside := Look.column([pic, name_label, price], 0)
	inside.alignment = BoxContainer.ALIGNMENT_CENTER
	b.add_child(inside)
	inside.set_anchors_preset(Control.PRESET_FULL_RECT)
	return b


# --- One building ---

func _building_panel(b: Dictionary) -> void:
	if b.is_empty():
		return
	var c := game.city
	var n := Numbers.building(b.type)
	var way: bool = c.layout.with_way().has(b.id)
	var things: Array = [
		Look.row([Look.label(n.name, 27, Look.GOLD, false, true), Look.space(), Look.button("Close", game.choose.bind(0), true, "", 16)]),
		Look.label(CityView.art().buildings[b.type + "-" + b.variant].name, 17, Look.DIM)]
	if b.home == City.EMPTY:
		things.append(Look.wrapped("Nobody lives here any more.", 340, 18, Look.BAD))
		var price: int = Numbers.all().settle_food
		things.append(Look.button("Settle it again for %d food" % price, game.settle.bind(b),
			way and c.purpose > 0 and c.stock("food") >= price))
	elif not way:
		things.append(Look.wrapped("No way to the main stair. It is dark and nobody works here." if b.home == City.SHELL else
			"Cut off. Its people cannot leave for work, but they still eat.", 340, 18, Look.BAD))
	for j in c.jobs_of(b):
		if j == "mend" and not c.hurt():
			continue
		things.append(_job(b, j))
	if b.type in ["glasshouse", "archive"]:
		var p: Dictionary = Numbers.all().parts[Numbers.part_of(b.type)]
		if not b.part:
			things.append(Look.wrapped("Room for an added part: %s, %d iron, under Build." % [p.name, p.iron], 340, 16))
		elif c.does_two(b):
			things.append(Look.wrapped("Both can work at the same time.", 340, 16, Look.GOOD))
		else:
			things.append(Look.wrapped("One or the other, unless a side room or a Hinge House gives it more room.", 340, 16))
	if b.type == "hinge-house":
		var pair := c.hinge_pair(b)
		var faced := c.layout.building(b.faces)
		if pair and faced:
			things.append(Look.wrapped("Its floor faces the %s on the %s, which can now do two jobs at once." % [Numbers.building(faced.type).name, "left" if faced.id == pair[0].id else "right"], 340, 16))
		else:
			things.append(Look.wrapped("It needs a building 4 wide directly on each side, each with its added part inside.", 340, 16))
	if n.get("waits"):
		things.append(Look.wrapped("This building waits for expeditions. It can stand here and be staffed, but it makes nothing yet.", 340, 16, Color("b9a7d8")))
	_panel(Look.column(things, 9), Control.PRESET_TOP_LEFT, Vector2(16, 72))


func _job(b: Dictionary, job: String) -> Control:
	var c := game.city
	var n: Dictionary = Numbers.all().jobs[job]
	var on: bool = job in b.jobs
	var why := c.job_blocked(b, job)
	var gives: Array[String] = ["%d crew%s" % [n.crews, "" if n.crews == 1 else "s"]]
	for k: String in ["food", "iron"]:
		if n.has(k):
			gives.append("+%d %s" % [roundi(c.less_danger(n[k]) / 10.0), k])
	if n.has("shifts"):
		gives.append("%d shifts" % n.shifts)
		if b.work.has(job):
			gives.append("%d done" % b.work[job].done)
		else:
			for k: String in c.cost_of(b, job):
				gives.append("costs %d %s" % [c.cost_of(b, job)[k], k])
	var button := Look.button("%s\n%s" % [n.name, " · ".join(gives)], game.set_job.bind(b, job, not on), on or why == "", why, 18)
	button.toggle_mode = true
	button.set_pressed_no_signal(on)
	button.alignment = HORIZONTAL_ALIGNMENT_LEFT
	button.custom_minimum_size = Vector2(340, 60)
	var out := Look.column([button], 2)
	if on:
		out.add_child(Look.label("At work. Click to stop.", 15, Look.GOOD))
	elif why:
		out.add_child(Look.wrapped(why, 340, 15, Look.BAD))
	return out


# --- After a shift ---

func _report() -> void:
	var r := game.report
	var things: Array = [Look.label("Evening of shift %d" % r.shift, 22, Look.GOLD, false, true)]
	things.append(Look.row([
		Look.label("Food %s, eaten %s" % [Look.signed(r.food), roundi(r.eaten / 10.0)], 18),
		Look.label("Iron %s" % Look.signed(r.iron), 18)], 20))
	for e: Dictionary in r.events:
		things.append(Look.wrapped(e.text, 300, 17, Look.BAD if e.kind == "bad" else Look.GOOD))
	var p := _panel(Look.column(things, 5), Control.PRESET_TOP_RIGHT, Vector2(-16, 72))
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE


func _question(content: Control) -> void:
	var dark := ColorRect.new()
	dark.color = Color(0.05, 0.04, 0.08, 0.6)
	_full(dark)
	dark.mouse_filter = Control.MOUSE_FILTER_STOP
	_root.add_child(dark)
	var centre := CenterContainer.new()
	_full(centre)
	dark.add_child(centre)
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.98), Look.EDGE, 26))
	p.add_child(content)
	centre.add_child(p)


func _portrait(who: Dictionary, size := 256) -> Control:
	return Look.column([Figure.of(who, size)])


func _traits(who: Dictionary) -> Control:
	var grid := GridContainer.new()
	grid.columns = 2
	grid.add_theme_constant_override("h_separation", 18)
	for t: Array in [["Body", Akhu.BODY[who.body]], ["Height", Akhu.TALL[who.height].left(1).to_upper() + Akhu.TALL[who.height].substr(1)], ["Mask", Akhu.MASK[who.mask]],
			["Outfit", Akhu.OUTFIT[who.outfit]], ["Colour", Akhu.DYE[who.dye]], ["Carries", Akhu.TOOL[who.tool]]]:
		grid.add_child(Look.label(t[0], 18, Look.DIM))
		grid.add_child(Look.label(t[1], 18))
	return grid


func _person(who: Dictionary) -> void:
	_question(Look.row([_portrait(who), Look.column([
		Look.label(who.name, 40, Look.CREAM, false, true),
		Look.label(Akhu.specialty(who), 22, Look.GOLD, true),
		_traits(who),
		Look.wrapped("The look is chance. Only the tool shows the specialty.", 320, 16),
		Look.button("Close", game.look_at_person.bind(-1))], 10)], 30))


func _newcomer() -> void:
	var c := game.city
	var who := c.newcomer
	var four := Look.row([], 10)
	for i in c.people.size():
		var p: Dictionary = c.people[i]
		var b := Look.button("Exchange for %s" % p.name, game.decide.bind(i), true, _looks(p), 17)
		var card := Look.column([Figure.of(p, 128), Look.label(p.name, 21, Look.CREAM, false, true), Look.label(Akhu.specialty(p), 17, Look.GOLD), b], 2)
		for l in card.get_children():
			if l is Label:
				l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		card.custom_minimum_size.x = 190
		four.add_child(card)
	_question(Look.column([
		Look.row([_portrait(who), Look.column([
			Look.label("%s is ready" % who.name, 38, Look.CREAM, false, true),
			Look.label(Akhu.specialty(who), 22, Look.GOLD, true), _traits(who)], 10)], 30),
		Look.wrapped("All four places are taken. Whoever is exchanged lives on in the city and does not come back.", 780, 18),
		four, Look.button("Keep the four as they are", game.decide.bind(-1))], 16))


# --- Beginning, menu, end ---

func _title() -> void:
	var things: Array = [Look.label("Into the Void", 62, Look.GOLD, false, true),
		Look.label("The home base", 24, Look.CREAM)]
	if game.has_save(0):
		things.append(Look.golden(Look.button("Go on", game.load_game.bind(0), true, "", 22)))
	things.append(Look.button("New city", game.new_city, true, "", 22))
	for i in range(1, 4):
		if game.has_save(i):
			things.append(Look.button("Load: " + game.save_name(i), game.load_game.bind(i)))
	var p := _panel(Look.column(things, 12), Control.PRESET_CENTER_LEFT, Vector2(90, 0), 34)
	p.custom_minimum_size.x = 400


func _menu() -> void:
	var things: Array = [Look.label("Menu", 34, Look.GOLD, false, true)]
	for i in range(1, 4):
		things.append(Look.row([
			Look.label(game.save_name(i) if game.has_save(i) else "Place %d is empty" % i, 18, Look.CREAM if game.has_save(i) else Look.DIM),
			Look.space(),
			Look.button("Save", game.save_game.bind(i), game.plan == null),
			Look.button("Load", game.load_game.bind(i), game.has_save(i))]))
	things.append(Look.wrapped("The game also saves by itself after every shift and every plan.", 440, 16))
	things.append(Look.wrapped("Wheel: closer and further. Right button or W A S D: move the view. H: hide everything and look at the city.", 440, 16))
	things.append(Look.row([Look.button("New city", game.new_city), Look.space(), Look.button("Back", game.toggle_menu)]))
	_question(Look.column(things, 12))


func _fallen() -> void:
	_question(Look.column([
		Look.label("The city has fallen", 40, Look.GOLD, false, true),
		Look.wrapped("After %d shifts nobody lives in Lif Khuf any more." % (game.city.shift - 1), 440, 19, Look.CREAM),
		Look.button("New city", game.new_city, true, "", 21), Look.button("Menu", game.toggle_menu)], 14))
