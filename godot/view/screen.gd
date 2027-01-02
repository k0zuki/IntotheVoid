class_name Screen
extends CanvasLayer
## Bars, panels and questions. Shows the state of the game and passes on what the
## player presses. It is built anew after every change, so it can never lag behind.

## tool, kind, name, price, what it can do
const TOOLS := [
	["pier", "", "Pier", "2 iron", "1 to 3 levels high. Carries a floor together with a second pier, at most 4 slots away."],
	["floor", "", "Floor", "2 a slot", "Rests on at least two piers, at most 4 slots apart. Reaches 1 slot beyond the last one."],
	["bridge", "", "Bridge", "3 iron", "Joins two floors on the same level, across a gap of up to 3 slots."],
	["stair", "", "Slanting stair", "3 a level", "Climbs up to 3 levels, one slot sideways on each. Runs in front of the buildings."],
	["stair", "straight", "Straight stair", "3 a level", "Climbs up to 3 levels, to and fro above the same slot. Runs in front of the buildings."],
	["lift", "", "Lift", "12 iron", "Climbs up to 6 levels and stops at every floor it touches. Runs in front of the buildings."],
	["street", "", "New street", "", "4 more slots at the end of the street. Dearer further out."],
	["part", "", "Added part", "10 iron", "A small bed for a Glasshouse, or the Academy for an Archive. It works only with a side room, or with a Hinge House beside it."],
	["room", "", "Side room", "10 iron", "Takes up the added part of a Glasshouse or an Archive, so that both work at once. +1 Danger."],
	["move", "", "Move", "free", "Puts a building somewhere else. Two of the same width can change places."],
	["take", "", "Take out", "", "Parts give their iron back, buildings do not."]]

## A lit building, small, for the buttons.
class HousePicture extends Control:
	var key := ""
	func _draw() -> void:
		var a: Dictionary = CityView.art().buildings[key]
		var fit := minf(size.x / a.size[0], size.y / a.size[1]) / CityView.FINE
		draw_set_transform(Vector2((size.x - a.size[0] * CityView.FINE * fit) / 2, size.y), 0, Vector2.ONE * fit)
		for k: String in ["shell", "windows", "door", "work-light", "mechanism"]:
			CityView._crop(self, a.layers[k], Vector2(0, -a.size[1] * CityView.FINE), Color(1.25, 1.22, 1.15))


## A part of the city as it looks, for the buttons.
class PartPicture extends Control:
	var tool := ""
	var kind := ""
	func _init() -> void:
		clip_contents = true
	func _draw() -> void:
		var bright := Color(2.3, 2.1, 1.8)   # so that dark masonry can be told from the dark button
		var t := func(f: String, r: Rect2, c := Color(1.35, 1.3, 1.22)) -> void:
			draw_texture_rect(CityView.tex(f), r, false, c)
		var wide := Vector2(96, 48)     # drawn on two slots by one, then fitted
		match tool:
			"pier", "stair": wide = Vector2(96, 104)
			"lift": wide = Vector2(60, 70)
			"street": wide = Vector2(200, 120)
			"room": wide = Vector2(96, 100)
			"bridge": wide = Vector2(150, 50)
		var fit := minf(size.x / wide.x, size.y / wide.y)
		draw_set_transform((size - wide * fit) / 2, 0, Vector2.ONE * fit)
		match tool:
			"route":
				var path := PackedVector2Array([Vector2(7, 37), Vector2(38, 37), Vector2(61, 11), Vector2(90, 11)])
				draw_polyline(path, Look.GOOD, 3.5, true)
				for pt in path:
					draw_circle(pt, 5, Look.GOLD)
					draw_circle(pt, 2, Look.NIGHT)
			"pier":
				t.call("parts/pier-shaft", Rect2(24, 48, 48, 36))
				t.call("parts/pier-foot", Rect2(24, 83, 48, 21))
				t.call("parts/pier-head", Rect2(24, 0, 48, 49))
			"floor":
				for x: float in [0.0, 48.0]:
					t.call("parts/pier-head", Rect2(x, 16, 48, 32), Color(0.8, 0.78, 0.8))
					t.call("parts/deck", Rect2(x, 9, 48, 8))
			"bridge":
				draw_texture_rect_region(CityView.tex("trim/landing-arch"), Rect2(0, 16, 150, 34), Rect2(45, 111, 668, 201), Color(1.35, 1.3, 1.22))
				t.call("parts/bridge", Rect2(3, 9, 144, 16))
			"stair":
				for i in 2:
					var left := (24.0 if kind == "straight" else i * 48.0)
					t.call("parts/stair", Rect2(left, 44 - i * 48, -48 if kind == "straight" and i == 1 else 48, 64), bright)
			"lift":
				draw_texture_rect_region(CityView.tex("parts/lift-guide"), Rect2(13, 8, 34, 90), Rect2(0, 0, 192, 508), Color(1.35, 1.3, 1.22))
				t.call("parts/lift-head", Rect2(12, 0, 36, 10))
				for c: String in ["parts/lift-car", "parts/lift-car-light"]:
					t.call(c, Rect2(15, 38, 30, 19))
			"street":
				t.call("street/span", Rect2(4, 0, 192, 192.0 * CityView.tex("street/span").get_height() / CityView.tex("street/span").get_width()))
			"part", "room":
				for k: String in ["shell", "light"]:
					if tool == "room":
						CityView._crop(self, CityView.art().rooms["side-room-b"][k], Vector2.ZERO)
					CityView._crop(self, CityView.art().rooms["small-bed-b"][k], Vector2.ZERO)
			_:
				var line := Look.GOLD if tool == "move" else Look.BAD
				if tool == "move":
					draw_rect(Rect2(6, 12, 30, 28), Look.DIM, false, 2)
					draw_rect(Rect2(62, 12, 30, 28), line, false, 2)
					draw_line(Vector2(28, 26), Vector2(68, 26), line, 3)
					draw_colored_polygon([Vector2(66, 19), Vector2(78, 26), Vector2(66, 33)], line)
				else:
					t.call("parts/deck", Rect2(24, 22, 48, 8))
					draw_line(Vector2(32, 10), Vector2(64, 42), line, 4)
					draw_line(Vector2(64, 10), Vector2(32, 42), line, 4)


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
	_tip_label.mouse_filter = Control.MOUSE_FILTER_IGNORE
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
		if game.hand == game.architect:
			_architect_dock()
		else:
			_build_dock()
	else:
		_dock()
		if game.chosen:
			_building_panel(game.city.layout.building(game.chosen))
		if game.report:
			_report()
	if game.trouble:
		_panel(Look.label(game.trouble, 18, Look.BAD, true), Control.PRESET_CENTER_TOP, Vector2(0, 72))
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


func describe(o: Dictionary, where: Vector2) -> void:
	if not o or not o.stroke:
		point(o.get("note", ""), where, false)
		return
	var description := Architect.name_of(o.stroke)
	if o.stroke.do == "building":
		var size := Numbers.building(o.stroke.type)
		var edge := game.get_viewport().get_canvas_transform() * CityView.at(o.stroke.c + size.w, o.stroke.l)
		where.x = maxf(edge.x, where.x)
	if o.problem:
		point(description + "   /   " + o.problem.why, where, true)
		return
	var cost: String = "%d iron" % o.iron if o.iron > 0 else "%d iron back" % -o.iron if o.iron < 0 else "Free"
	var note: String = o.get("note", "")
	if o.get("sketch"):
		description = "Sketch   /   " + description
		note = "Click to pin %d pieces" % o.trace.size()
		if not o.has_way:
			note += "   ·   Needs access"
	elif o.get("pinned"):
		note = "Click to place" if o.active else "Space to place"
	elif o.get("lost"):
		note = "No street access   ·   %d" % o.lost.size()
	elif o.get("connected"):
		note += ("   ·   " if note else "") + "Connects %d" % o.connected.size()
	var due: int = game.plan.iron() + o.iron - game.city.stock("iron")
	if due > 0:
		cost += "   ·   %d short" % due
	point(description + "   /   " + cost + ("\n" + note if note else ""), where, due > 0)


func _panel(content: Control, preset: int, offset: Vector2, pad := 14) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.94), Look.EDGE, pad))
	p.add_child(content)
	_root.add_child(p)
	p.set_anchors_and_offsets_preset(preset, Control.PRESET_MODE_MINSIZE)
	p.grow_horizontal = Control.GROW_DIRECTION_BEGIN if preset in [Control.PRESET_TOP_RIGHT, Control.PRESET_CENTER_RIGHT] else Control.GROW_DIRECTION_END
	p.position += offset
	return p


# --- The bar above ---

func _top_bar() -> void:
	var c := game.city
	var f := game.outlook
	var bar := PanelContainer.new()
	bar.add_theme_stylebox_override("panel", Look.box(Color(Look.NIGHT, 0.92), Color.TRANSPARENT, 9))
	bar.set_anchors_preset(Control.PRESET_TOP_WIDE)
	var things: Array = [Look.label("Shift %d" % c.shift, 27, Look.GOLD, false, true),
		Look.label("Day" if Landscape.is_day(c.shift) else "Night", 18, Look.DIM), _gap(8)]
	things.append(_amount("Food", c.stock("food"), "%s next shift" % Look.signed(f.food_change), f.food_change < 0,
		"Every building with people in it eats %d food in the evening." % Numbers.all().meal))
	things.append(_amount("Iron", c.stock("iron"), "%s next shift" % Look.signed(f.iron_change), false, "Pays for everything you build. Foundries make it."))
	things.append(_amount("Lore", c.lore, "", false, "Mends masks, and later pays for lessons and for the Workshop."))
	things.append(Look.space())
	things.append(_meter("Danger", c.danger, 100, Color("b9a7d8"),
		"Everything makes %d percent less food and iron. Each new building adds 2. The clouds rise with it." % c.danger))
	things.append(_meter("Purpose", c.purpose, 10, Look.GOLD,
		"Without expeditions nothing could fill it again, so in this version it stands still."))
	if game.trial:
		things.append(Look.label("TRIAL", 15, Look.GOOD, true))
	things.append(Look.button("Architect   F6" if game.hand == game.architect else "Classic   F6",
		game.switch_builder, true, "Compare builders on this same plan. F6 changes the controls and view.", 17))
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
	var end := Look.golden(Look.button("End the shift", game.end_shift, not c.fallen and c.newcomer.is_empty(), "Every building does its work, then everybody eats. (Space)", 24))
	end.custom_minimum_size = Vector2(190, 64)
	var idle := ""
	for b: Dictionary in c.layout.buildings:
		if b.type == "mask-house" and b.home == City.LIVED and not b.jobs and c.job_blocked(b, "new") == "":
			idle = "A Mask House is free"
	var f := game.outlook
	if f.short:
		idle = _hunger(f)
	var idle_label := Look.wrapped(idle, 200, 16, Look.BAD if f.short else Look.GOLD)
	idle_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var right := Look.column([end, idle_label], 4)
	right.alignment = BoxContainer.ALIGNMENT_CENTER
	right.custom_minimum_size.x = 200
	_dock_panel(Look.row([build, Look.space(), people, Look.space(), right], 16))


static func _hunger(f: Dictionary) -> String:
	return "Too little food for the next meal. The people of the %s would leave." % f.leaves


## One of the four places for specialists.
func _place(i: int) -> Control:
	var c := game.city
	if i >= c.people.size():
		var coming := c.coming()
		var k := i - c.people.size()
		var things: Array = []
		if k < coming.size():
			var all: int = Numbers.all().jobs["new"].shifts
			var steps := ProgressBar.new()
			steps.custom_minimum_size = Vector2(130, 8)
			steps.show_percentage = false
			steps.max_value = all
			steps.value = all - coming[k]
			steps.add_theme_stylebox_override("background", Look.box(Look.STONE, Look.EDGE, 0))
			steps.add_theme_stylebox_override("fill", Look.box(Look.GOLD, Color.TRANSPARENT, 0))
			things = [Look.label("Somebody new", 17, Look.GOLD, true), steps,
				Look.label("here in %d shift%s" % [coming[k], "" if coming[k] == 1 else "s"], 16, Look.CREAM)]
		else:
			things = [Look.label("Free place", 17, Look.DIM), Look.wrapped(_why_nobody_comes() if k == 0 else "", 160, 14)]
		for l: Control in things:
			if l is Label:
				l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var empty := Look.column(things, 4)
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


func _why_nobody_comes() -> String:
	var c := game.city
	var houses := c.layout.buildings.filter(func(b: Dictionary) -> bool: return b.type == "mask-house" and b.home == City.LIVED)
	if not houses:
		return "No Mask House"
	for b: Dictionary in houses:
		if not c.layout.with_way().has(b.id):
			continue
		if b.get("rest") or b.jobs:
			return "The Mask House was told to rest" if not b.jobs else "The Mask House is mending a mask"
		return "The Mask House waits for food"
	return "The Mask House has no way to the street"


static func _looks(who: Dictionary) -> String:
	return "%s and %s · %s mask · %s in %s · carries %s" % [Akhu.BODY[who.body], Akhu.TALL[who.height],
		Akhu.MASK[who.mask], Akhu.OUTFIT[who.outfit], Akhu.DYE[who.dye].to_lower(), Akhu.TOOL[who.tool].to_lower()]


# --- Building ---

func _architect_dock() -> void:
	var a := game.architect
	var p := game.plan
	var bill := p.iron()
	var left := game.city.stock("iron") - bill
	var tabs := Look.column([], 4)
	var names := ["Buildings", "Structure", "Connections", "Changes"]
	for i in names.size():
		var tab := Look.button("%d    %s" % [i + 1, names[i]], game.pick_tab.bind(i), true, "", 17)
		tab.alignment = HORIZONTAL_ALIGNMENT_LEFT
		tab.custom_minimum_size.x = 161
		if i == a.tab:
			Look.golden(tab)
		tabs.add_child(tab)
	var hint := a.hint()
	var ink := Look.GOLD
	if not a.tracing and a.tool == "building":
		if p.now.with_way().size() < p.now.buildings.size():
			hint = "A building needs access. Press 3 and point at it to compare possible connections."
		elif game.trial and p.now.buildings.size() == 3 and a.type == "archive" and not p.changed():
			hint = "Aim between levels 3 and 6 above the gap on the left. Click to pin the Archive. R adjusts pier spacing before pinning."
	if p.ends_the_city():
		hint = "The city will fall. Nobody would live here."
		ink = Look.BAD
	elif game.outlook.short:
		hint = _hunger(game.outlook)
		ink = Look.BAD
	var cards := Look.row([], 9)
	if a.tracing:
		var step: Dictionary = a.tracing[0]
		var list := Look.column([Look.label("TRACING     /     %d PIECES LEFT" % a.tracing.size(), 16, Look.GOOD, true),
			Look.label(Architect.name_of(step), 30, Look.CREAM, false, true)], 3)
		var queue := PackedStringArray()
		for s: Dictionary in a.tracing.slice(1, 5):
			queue.append(Architect.name_of(s))
		if queue:
			list.add_child(Look.label("Then    " + "   →   ".join(queue), 17, Look.DIM))
		cards.add_child(list)
		cards.add_child(Look.space())
		var price: int = a.aim(Vector2.ZERO, p).iron
		var put := Look.golden(Look.button("Place for %d iron    Space" % price, game._place_preview.bind(true)))
		var stop := Look.button("Release tracing    Esc", game.take_tool.bind(a.tool, a.type))
		var actions := Look.column([put, stop], 6)
		actions.alignment = BoxContainer.ALIGNMENT_CENTER
		cards.add_child(actions)
	elif a.tab == 0:
		for type: String in Numbers.all().buildings:
			var n := Numbers.building(type)
			var pic := HousePicture.new()
			pic.key = "%s-%s" % [type, p.next_variant(type)]
			var price := Layout.building_price(type, p.now.count(type))
			cards.add_child(_card(pic, n.name, "%d × %d    ·    %d iron" % [n.w, n.h, price],
				n.does, "building", type))
	else:
		var groups := [[], [0, 1, 6], [-1, 5, 3, 4, 2], [9, 7, 8, 10]]
		for j: int in groups[a.tab]:
			var t: Array = TOOLS[j] if j >= 0 else ["route", "", "Find a link", "R to cycle", "Preview a single piece that reconnects a terrace."]
			var pic := PartPicture.new()
			pic.tool = t[0]
			pic.kind = t[1]
			var cost: String = t[3]
			if j == 6:
				cost = "W %d   /   E %d iron" % [Layout.street_price(p.now.west), Layout.street_price(p.now.east)]
			cards.add_child(_card(pic, t[2], cost, t[4], t[0], t[1]))
	cards.custom_minimum_size.y = 121
	var help := Look.label(hint, 17, ink, true)
	help.clip_text = true
	help.tooltip_text = hint
	help.mouse_filter = Control.MOUSE_FILTER_PASS
	var center := Look.column([cards, help], 8)
	center.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	center.alignment = BoxContainer.ALIGNMENT_CENTER
	var history := Look.row([Look.button("Undo", game.undo, p.changed(), "Ctrl+Z", 17),
		Look.button("Redo", game.undo.bind(true), p.can_redo(), "Ctrl+Y", 17),
		Look.button("Discard" if p.changed() else "Close", game.close_plan, true, "Leave the city untouched.", 17)], 6)
	for control: Control in history.get_children():
		control.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var pay := Look.golden(Look.button("Build plan      Enter", game.confirm_plan,
		p.changed() and left >= 0 and not a.tracing, "Pay once for every drawn piece.", 20))
	var total := "%d iron" % bill if bill >= 0 else "%d back" % -bill
	var expense := "%d left" % left if left >= 0 else "%d short" % -left
	var stats := "%d strokes    ·    +%d Danger" % [p.steps(), p.danger()]
	var meal := game.then.stock("food") - game.city.stock("food")
	if meal:
		stats += "    ·    %s food" % Look.signed(meal)
	var summary := Look.column([Look.row([Look.label(total, 23, Look.CREAM, true), Look.space(),
		Look.label(expense, 19, Look.GOOD if left >= 0 else Look.BAD, true)]),
		Look.label(stats, 16, Look.DIM), pay, history], 5)
	summary.custom_minimum_size.x = 282
	summary.alignment = BoxContainer.ALIGNMENT_CENTER
	_dock_panel(Look.row([tabs, center, summary], 22))


func _card(pic: Control, title: String, cost: String, tip: String, tool: String, kind: String) -> Button:
	var active := game.hand.tool == tool and game.hand.type == kind
	var b := _picture_button(pic, title, cost, tip, 74, game.take_tool.bind(tool, kind), active)
	b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b.custom_minimum_size.x = 128
	b.add_theme_stylebox_override("normal", Look.box(Color("231f2b"), Color("51404a"), 6))
	b.add_theme_stylebox_override("pressed", Look.box(Color("483139"), Look.GOLD, 6, 2))
	return b


func _build_dock() -> void:
	var plan := game.plan
	var houses := Look.row([], 6)
	for type: String in Numbers.all().buildings:
		houses.add_child(_house_button(type))
	var tools := GridContainer.new()
	tools.columns = 6
	tools.add_theme_constant_override("h_separation", 6)
	tools.add_theme_constant_override("v_separation", 6)
	for t: Array in TOOLS:
		var price: String = t[3]
		if t[0] == "street":
			price = "%d or %d iron" % [Layout.street_price(plan.now.west), Layout.street_price(plan.now.east)]
			if plan.now.west == plan.now.east:
				price = "%d iron" % Layout.street_price(plan.now.west)
		var pic := PartPicture.new()
		pic.tool = t[0]
		pic.kind = t[1]
		tools.add_child(_picture_button(pic, t[2], price, t[4], 50, game.take_tool.bind(t[0], t[1]),
			game.hand.tool == t[0] and (t[0] != "stair" or game.hand.type == t[1])))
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
	# What is paid or paid back at once, because somebody new begins or work is given up.
	var food := game.then.stock("food") - game.city.stock("food")
	if food:
		sum.add_child(Look.label("%d food back" % food if food > 0 else "%d food for somebody new" % -food, 16, Look.GOLD))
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
	if plan.ends_the_city():
		hint = Look.label("Nobody would live here any more. If you confirm this, the city falls.", 17, Look.BAD, true)
	elif game.outlook.short:
		hint = Look.label(_hunger(game.outlook), 17, Look.BAD, true)
	_dock_panel(Look.column([hint, Look.row([houses, Look.space(), tools, Look.space(), sum, ends], 12)], 6))


func _house_button(type: String) -> Button:
	var n := Numbers.building(type)
	var already := game.plan.now.count(type)
	var pic := HousePicture.new()
	pic.key = "%s-%s" % [type, game.plan.next_variant(type)]
	return _picture_button(pic, n.name, "%d iron" % Layout.building_price(type, already),
		"%s. %d slots wide, %d high.%s" % [n.does, n.w, n.h, " It waits for expeditions." if n.get("waits") else ""],
		100, game.take_tool.bind("building", type), game.hand.tool == "building" and game.hand.type == type)


func _picture_button(pic: Control, called: String, price: String, tip: String, high: int, what: Callable, on: bool) -> Button:
	var wide := 100 if high > 60 else 88
	var b := Look.button("", what, true, tip)
	b.toggle_mode = true
	b.button_pressed = on
	pic.custom_minimum_size = Vector2(wide - 8, high)
	pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var words: Array = [pic, Look.label(called, 15, Look.CREAM, true)]
	if price:
		words.append(Look.label(price, 14, Look.DIM))
	for l: Control in words.slice(1):
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var inside := Look.column(words, -2)
	inside.alignment = BoxContainer.ALIGNMENT_CENTER
	b.custom_minimum_size = Vector2(wide, high + 42)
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
			"Cut off from the street. Nobody works, but its people still eat.", 340, 18, Look.BAD))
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
			things.append(Look.wrapped("The added part has no room to work. Build a side room, or let a Hinge House face this building.", 340, 16))
	if b.type == "hinge-house":
		var pair := c.hinge_pair(b)
		var faced := c.layout.building(b.faces)
		if pair and faced in pair:
			things.append(Look.wrapped("Its floor faces the %s on the %s, which can now do two jobs at once." % [Numbers.building(faced.type).name, "left" if faced.id == pair[0].id else "right"], 340, 16))
		elif pair:
			things.append(Look.wrapped("The neighbour it faced is gone. Turn its floor to lend it again.", 340, 16, Look.BAD))
		else:
			things.append(Look.wrapped("It needs a building 4 wide directly on each side, each with its added part inside.", 340, 16))
	if n.get("waits"):
		things.append(Look.wrapped("This building waits for expeditions. It can stand here, but it makes nothing yet.", 340, 16, Color("b9a7d8")))
	_panel(Look.column(things, 9), Control.PRESET_TOP_LEFT, Vector2(16, 72))


func _job(b: Dictionary, job: String) -> Control:
	var c := game.city
	var n: Dictionary = Numbers.all().jobs[job]
	var gives: Array[String] = []
	for k: String in ["food", "iron"]:
		if n.has(k):
			gives.append("+%s %s each shift" % [Look.tenths(c.less_danger(n[k])), k])
	if not n.get("asks"):   # works by itself
		var at_work := job in c.works(b)
		var words := " · ".join([n.name] + gives)
		if at_work:
			return Look.label(words, 18, Look.GOOD, true)
		return Look.label(words + " · stands still", 18, Look.DIM)
	var on: bool = job in b.jobs
	var why := c.job_blocked(b, job)
	if n.has("shifts"):
		gives.append("%d shifts" % n.shifts)
		if b.work.has(job):
			gives.append("%d done" % b.work[job].done)
		else:
			for k: String in c.cost_of(b, job):
				gives.append("costs %d %s" % [c.cost_of(b, job)[k], k])
	else:
		gives.append("Takes one shift")
	var button := Look.button("%s\n%s" % [n.name, " · ".join(gives)], game.set_job.bind(b, job, not on), on or why == "", why, 18)
	button.toggle_mode = true
	button.set_pressed_no_signal(on)
	button.alignment = HORIZONTAL_ALIGNMENT_LEFT
	button.custom_minimum_size = Vector2(340, 60)
	var out := Look.column([button], 2)
	if on:
		out.add_child(Look.label("Begun. Click to stop.", 15, Look.GOOD))
	elif why:
		out.add_child(Look.wrapped(why, 340, 15, Look.BAD))
	return out


# --- After a shift ---

func _report() -> void:
	var r := game.report
	var things: Array = [Look.label("%s after shift %d" % ["Evening" if Landscape.is_day(r.shift) else "Morning", r.shift], 22, Look.GOLD, false, true)]
	things.append(Look.row([
		Look.label("Food %s" % Look.signed(r.food_change), 18), Look.label("Iron %s" % Look.signed(r.iron_change), 18)], 20))
	things.append(Look.label("The fields gave %s food, the city ate %s." % [Look.tenths(r.food), Look.tenths(r.eaten)], 16, Look.DIM))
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
		Look.label("The Weighhouse   /   Construction", 21, Look.CREAM),
		Look.golden(Look.button("Try both builders", game.start_trial, true, "Fixed city with 600 iron. No saves.", 23)),
		Look.row([Look.button("12 buildings", game.start_trial.bind(12)), Look.button("21 buildings", game.start_trial.bind(21))], 12),
		Look.label("F6 switches builders on the same plan.", 17, Look.DIM),
		Look.label("600 iron    ·    Trial progress is temporary", 16, Look.DIM)]
	var last := Saves.read(0)
	if last.state == "good":
		things.append(Look.golden(Look.button("Go on", game.load_game.bind(0), true, "", 22)))
	elif last.state == "bad":
		things.append(Look.wrapped("The last game cannot be read.", 330, 16, Look.BAD))
	things.append(Look.button("New city", game.new_city, true, "", 22))
	for i in range(1, 4):
		var save := Saves.read(i)
		if save.state == "good":
			things.append(Look.button("Load: " + game.save_name(save), game.load_game.bind(i)))
	var p := _panel(Look.column(things, 12), Control.PRESET_CENTER_RIGHT, Vector2(-90, 0), 34)   # the far towers stay in sight
	p.custom_minimum_size.x = 400


func _menu() -> void:
	var things: Array = [Look.label("Menu", 34, Look.GOLD, false, true)]
	if game.trial:
		things.append(Look.wrapped("Construction trial   ·   Saving is off. Restart to return to the same %d buildings with 600 iron." % game.trial_size, 420, 19))
		things.append(Look.button("Restart trial", game.start_trial.bind(game.trial_size)))
		things.append(Look.button("Return to title", game.return_to_title))
		things.append(Look.button("Resume", game.toggle_menu))
		_question(Look.column(things, 12))
		return
	for i in range(1, 4):
		var save := Saves.read(i)
		var words := "Place %d is empty" % i
		if save.state == "good":
			words = game.save_name(save)
		elif save.state == "bad":
			words = "Place %d cannot be read" % i
		things.append(Look.row([
			Look.label(words, 18, Look.CREAM if save.state == "good" else Look.BAD if save.state == "bad" else Look.DIM),
			Look.space(),
			Look.button("Save", game.save_game.bind(i), game.plan == null),
			Look.button("Load", game.load_game.bind(i), save.state == "good")]))
	things.append(Look.wrapped("The game also saves by itself after every shift and every plan.", 440, 16))
	things.append(Look.wrapped("Wheel: closer and further. Right button or W A S D: move the view. H: hide everything and look at the city.", 440, 16))
	things.append(Look.row([Look.button("New city", game.new_city), Look.space(), Look.button("Back", game.toggle_menu)]))
	things.append(Look.button("Return to title", game.return_to_title, game.plan == null, "Save first to keep your changes."))
	_question(Look.column(things, 12))


func _fallen() -> void:
	_question(Look.column([
		Look.label("The city has fallen", 40, Look.GOLD, false, true),
		Look.wrapped("After %d shifts nobody lives in Lif Khuf any more." % (game.city.shift - 1), 440, 19, Look.CREAM),
		Look.button("New city", game.new_city, true, "", 21), Look.button("Menu", game.toggle_menu)], 14))
