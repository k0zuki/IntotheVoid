extends SceneTree
## godot --headless --path godot --script res://tools/check_architect.gd

var failures := 0
var checks := 0


func _initialize() -> void:
	_run.call_deferred()


func expect(condition: bool, message: String) -> void:
	checks += 1
	if not condition:
		failures += 1
		printerr("FAIL  ", message)


func finish_guide(a: Architect, p: Plan) -> void:
	var count := a.tracing.size()
	for i in count:
		var old := p.steps()
		expect(a.place(p, a.aim(Vector2.ZERO, p), true), "Place the next piece")
		expect(p.steps() == old + 1 and not p.now.problem(), "One legal stroke")
	expect(a.tracing.is_empty(), "Guide finished")


func _run() -> void:
	var game: Main = load("res://main.tscn").instantiate()
	root.add_child(game)
	await process_frame
	game.start_trial()
	var c := game.city
	var p := game.plan
	var a := game.architect
	var before := c.data()
	var cursor := Vector2(6, 4.5)
	var offer := a.aim(cursor, p)
	expect(offer.get("sketch", false) and offer.iron == 42 and offer.trace.size() == 4, "Archive and supports quoted together")
	a.turn = 1
	var alternate := a.aim(cursor, p)
	expect(offer.trace[0].c != alternate.trace[0].c and offer.iron == alternate.iron, "Different spacing, same price")
	expect(a.place(p, offer) and not p.changed(), "Pin without drawing")
	expect(not a.place(p, a.aim(Vector2.ZERO, p)), "Miss the highlighted piece")
	expect(c.data() == before and not p.now.piers, "No changes under a tracing")
	var t := Trim.new()
	for i in 3:
		var piece := a.aim(Vector2.ZERO, p)
		expect(a.place(p, piece, true), "Accept support")
		t.read(p.now, {}, {}, {})
		expect(t.walls.is_empty(), "Piers and new floor show no buildings")
	expect(a.place(p, a.aim(cursor, p)), "Click on the indicated Archive")
	t.read(p.now, {}, {}, {})
	expect(t.walls.size() == 4 and p.iron() == 42 and p.steps() == 4, "Only the footprint gains walls")
	var id: int = p.now.buildings[-1].id
	expect(not p.now.with_way().has(id), "No free route")
	a.take_up("route")
	var link := a.aim(cursor, p)
	expect(link.stroke.do == "lift" and link.iron == 12 and link.connected.size() == 1, "Lift restores access")
	a.turn += 1
	var stair := a.aim(cursor, p)
	expect(stair.stroke.do == "stair" and stair.iron == 9, "Cycle to a stair")
	expect(a.place(p, link) and p.now.with_way().has(id) and p.iron() == 54, "Requested lift only")
	var built := p.now.data()
	game.switch_builder()
	expect(game.hand == game.classic and game.plan == p and p.now.data() == built, "Same plan in Classic")
	game.undo()
	expect(p.iron() == 42 and p.can_redo(), "Step back")
	game.switch_builder()
	game.undo(true)
	expect(p.now.data() == built and c.data() == before, "Redo across builders")
	game.confirm_plan()
	expect(game.plan == null and c.stock("iron") == 546 and c.layout.building(id).home == City.LIVED, "Exact payment and occupation")
	expect(Saves.whole(c.data()) and City.from_data(c.data()).layout.data() == c.layout.data(), "Round trip with existing format")
	p = Plan.open(c)
	a.take_up("take")
	var take := a.aim(Vector2(4, 1.5), p)
	expect(take.stroke.what == "lift" and take.iron == -12 and take.lost.size() == 1, "Preview outage and refund")
	a.take_up("building", "workshop")
	offer = a.aim(Vector2(6, 7), p)
	expect(offer.get("sketch", false) and offer.trace[0].a == 3, "Stack on the lower pier heads")
	if offer.get("sketch"):
		a.place(p, offer)
		finish_guide(a, p)
		expect(p.iron() == offer.iron, "Second storey matches quote")
		p.undo()
		expect(not p.draw({"do": "building", "type": "glasshouse", "c": 4, "l": 6}), "Different branch after undo")
		expect(not p.can_redo(), "Forget superseded redo")
	game.start_trial()
	p = game.plan
	a.take_up("floor")
	a.press(Vector2(11.5, 3))
	offer = a.aim(Vector2(.5, 3), p)
	a.release()
	expect(offer.get("sketch", false) and offer.iron == 32, "Right-to-left full deck uses four piers")
	if offer.get("sketch"):
		a.place(p, offer)
		finish_guide(a, p)
		expect(p.now.piers.size() == 4 and p.now.floors.size() == 12, "Valid long span")
		expect(not p.draw({"do": "building", "type": "glasshouse", "c": 0, "l": 3}), "First building")
		a.take_up("building", "archive")
		expect(not a.aim(Vector2(2, 4.5), p).problem.is_empty(), "No displacement from an occupied spot")
		expect(not a.aim(Vector2(15, 4.5), p).problem.is_empty(), "Grand Void stays clear")
		var here := a.aim(Vector2(6, 4.5), p)
		expect(not here.problem and not here.has("sketch") and here.iron == 30, "Build directly on an existing floor")
		game.city.iron = 0
		game.confirm_plan()
		expect(game.plan == p and not game.city.layout.piers, "Unaffordable plan stays editable")
	_bridge()
	_many()
	for count in range(3, 22):
		var example := Trial.make(count)
		expect(example.layout.buildings.size() == count and not example.layout.problem(), "Legal trial %d" % count)
		expect(example.layout.with_way().size() == count, "Every trial building connected")
		expect(Saves.whole(example.data()), "Same city format")
	for count in [12, 21]:
		game.start_trial(count)
		var seed_city := game.city.data()
		game.open_plan()
		game.switch_builder()
		game.switch_builder()
		game.close_plan()
		expect(game.city.data() == seed_city, "Trial comparison preserves the city")
	game.return_to_title()
	expect(game.at_title and not game.trial and not game.plan, "Leave trial")
	await _controls(game)
	await process_frame
	print("%d Architect checks, %d failures." % [checks, failures])
	quit(1 if failures else 0)


func _click(pos: Vector2) -> void:
	var motion := InputEventMouseMotion.new()
	motion.position = pos
	root.push_input(motion, true)
	for down in [true, false]:
		var click := InputEventMouseButton.new()
		click.button_index = MOUSE_BUTTON_LEFT
		click.position = pos
		click.pressed = down
		root.push_input(click, true)


func _key(code: Key) -> void:
	var press := InputEventKey.new()
	press.keycode = code
	press.pressed = true
	root.push_input(press, true)
	press = press.duplicate()
	press.pressed = false
	root.push_input(press, true)


func _controls(game: Main) -> void:
	for i in 3:
		await process_frame
	var button: Button
	for control in game.screen.find_children("*", "Button", true, false):
		if control.text == "Try both builders":
			button = control
	expect(button != null, "Trial offered from title")
	if not button:
		return
	_click(button.get_global_rect().get_center())
	await process_frame
	expect(game.trial and game.plan != null, "Title button opens trial")
	if not game.plan:
		return
	var position := root.get_canvas_transform() * CityView.at(6, 4.5)
	_click(position)
	expect(game.architect.tracing.size() == 4, "Click pins the building")
	for i in 4:
		_key(KEY_SPACE)
		await process_frame
	expect(game.plan.steps() == 4, "Space accepts exactly four pieces")
	_key(KEY_3)
	_click(position)
	expect(game.plan.iron() == 54, "Connection tool on 3, click to connect")
	_key(KEY_F6)
	expect(game.hand == game.classic and game.plan.iron() == 54, "F6 retains the bill")
	_key(KEY_F6)
	_key(KEY_ENTER)
	await process_frame
	expect(not game.plan and game.city.stock("iron") == 546, "Enter buys the plan")
	_key(KEY_B)
	_key(KEY_2)
	expect(game.hand.tool == "floor", "Select structure with 2")
	_key(KEY_ESCAPE)
	_key(KEY_ESCAPE)
	expect(not game.plan, "Esc drops tool and empty plan")
	_key(KEY_ESCAPE)
	expect(game.menu_open, "Esc opens menu")
	_key(KEY_ESCAPE)
	expect(not game.menu_open, "Esc resumes")
	game.return_to_title()


func _bridge() -> void:
	var a := Architect.new()
	var p := Plan.open(City.found(109))
	for x: int in [0, 6]:
		a.take_up("floor")
		a.press(Vector2(x + .5, 3))
		var o := a.aim(Vector2(x + 3.5, 3), p)
		a.release()
		if a.place(p, o):
			finish_guide(a, p)
	expect(not p.draw({"do": "lift", "g": 0, "a": 0, "b": 3}), "Connect one deck")
	a.take_up("route")
	var o := a.aim(Vector2(8, 3), p)
	expect(o.stroke.get("do") == "bridge" and o.iron == 3, "Bridge from a reachable deck")
	expect(a.place(p, o) and p.now.reached().has(Vector2i(8, 3)), "Bridge really connects")


func _many() -> void:
	var p := Plan.open(City.found(109))
	var a := Architect.new()
	for kind: String in Numbers.all().buildings:
		a.take_up("building", kind)
		for x in [2, 6, 10, 21, 25, 29]:
			var o := a.aim(Vector2(x, 3 + Numbers.building(kind).h * .5), p)
			expect(o.get("sketch", false), "Supported preview for %s at %d" % [kind, x])
			if o.get("sketch"):
				var other := Plan.open(City.found(109))
				for stroke: Dictionary in o.trace:
					expect(not other.draw(stroke), "Every proposed piece may stand")
				expect(o.iron == other.iron() and other.now.buildings[-1].variant == o.stroke.variant, "Same variant and price")
	expect(not p.changed(), "Hover never changes plan")
