class_name Main
extends Node2D
## Holds one game together: the rules in rules/, the picture and the screens in
## view/, the mouse and the saved games.

var city: City
var plan: Plan            ## while building, otherwise null
var architect := Architect.new()
var classic := Hand.new()
var hand: Hand = architect
var trial := false
var trial_size := 3
var chosen := 0           ## the building whose panel is open
var looked_at := -1       ## the specialist one looks at
var report := {}
var then: City            ## the city as it would be once the plan is built, or as it is
var outlook := {}         ## what ending the shift would bring to it
var menu_open := false
var at_title := true
var view_only := false
var trouble := ""         ## what the player must know about saving

var view: CityView
var screen: Screen
var _camera: Camera2D
var _pan := false
var _last_cell := Vector3i.MAX
var _aimed := {}
var _mouse := Vector2.ZERO   ## on the screen


func _ready() -> void:
	view = CityView.new()
	add_child(view)
	_camera = Camera2D.new()
	add_child(_camera)
	_camera.make_current()
	screen = Screen.new(self)
	add_child(screen)
	city = City.found(_new_seed())
	get_viewport().size_changed.connect(_clamp_camera)
	_camera.position = Vector2(836, 470)
	_camera.zoom = Vector2.ONE * _least_zoom()
	_clamp_camera()
	refresh()


func _new_seed() -> int:
	return int(Time.get_unix_time_from_system() * 1000) & 0x7fffffff


func refresh() -> void:
	then = city.after(plan) if plan else city
	outlook = then.forecast()
	view.drafting = hand == architect
	view.refresh(city, plan, then)
	view.choose(chosen)
	view.set_see_through(plan != null and hand.tool in ["pier", "take", "floor"])
	screen.refresh()


# --- What the buttons do ---

func new_city() -> void:
	trial = false
	_enter(City.found(_new_seed()))
	save_game(0)


## Both builders can edit the very same Plan. No changes to the seed, clock,
## camera, city, stock or history when switching hands.
func switch_builder() -> void:
	var tool := hand.tool
	var kind := hand.type
	hand.take_up("")
	hand = classic if hand == architect else architect
	hand.take_up(tool if tool != "route" else "", kind)
	_clear_aim()
	refresh()


func start_trial(count := 3) -> void:
	trial = true
	trial_size = count
	var c := Trial.make(count)
	_camera.position = Vector2(836, 470)
	_camera.zoom = Vector2.ONE * _least_zoom()
	_enter(c)
	if count == 3:
		open_plan()
		take_tool("building", "archive")


func return_to_title() -> void:
	trial = false
	_enter(City.found(_new_seed()))
	at_title = true
	_camera.position = Vector2(836, 470)
	_camera.zoom = Vector2.ONE * _least_zoom()
	refresh()


func pick_tab(index: int) -> void:
	architect.tab = index
	take_tool(["building", "floor", "route", "move"][index], "archive" if index == 0 else "")


func _clear_aim() -> void:
	_aimed = {}
	_last_cell = Vector3i.MAX
	view.set_ghost({})
	screen.point("", _mouse, false)


func _enter(c: City) -> void:
	city = c
	plan = null
	hand.take_up("")
	chosen = 0
	looked_at = -1
	report = {}
	menu_open = false
	view_only = false
	trouble = ""
	at_title = false
	view.sky.begin_shift(c.shift, false)
	_aim(Vector2.ZERO, true)
	refresh()


func toggle_menu() -> void:
	menu_open = not menu_open
	hand.release()
	_clear_aim()
	screen.refresh()


func choose(id: int) -> void:
	chosen = id
	view.choose(id)
	screen.refresh()


func look_at_person(i: int) -> void:
	looked_at = i
	screen.refresh()


func decide(i: int) -> void:
	city.decide(i)
	save_game(0)
	refresh()


func set_job(b: Dictionary, job: String, on: bool) -> void:
	city.set_job(b, job, on)
	refresh()


func settle(b: Dictionary) -> void:
	city.settle(b)
	refresh()


func end_shift() -> void:
	if plan or city.fallen or at_title or menu_open or not city.newcomer.is_empty():
		return
	report = city.end_shift()
	save_game(0)
	view.sky.begin_shift(city.shift, true)
	refresh()


func open_plan() -> void:
	if plan or city.fallen or at_title or not city.newcomer.is_empty():
		return
	plan = Plan.open(city)
	chosen = 0
	report = {}
	refresh()


func take_tool(tool: String, type: String) -> void:
	hand.take_up(tool, type)
	_clear_aim()
	refresh()


func undo(forward := false) -> void:
	if plan:
		if forward:
			plan.redo()
		else:
			plan.undo()
		hand.take_up(hand.tool, hand.type)
		_clear_aim()
		refresh()


func close_plan() -> void:
	plan = null
	hand.take_up("")
	_aim(Vector2.ZERO, true)
	refresh()


func confirm_plan() -> void:
	if plan and architect.tracing.is_empty() and plan.changed() and city.confirm(plan):
		close_plan()
		save_game(0)


# --- Mouse and keys ---

func _unhandled_input(e: InputEvent) -> void:
	if menu_open and e is InputEventKey and e.pressed and e.keycode == KEY_ESCAPE:
		toggle_menu()
		return
	if at_title or menu_open:
		return
	if e is InputEventMouse:
		_mouse = e.position
	if e is InputEventMouseButton:
		_mouse_button(e)
	elif e is InputEventMouseMotion:
		if _pan:
			_camera.position -= e.relative / _camera.zoom
			_clamp_camera()
		_aim(_slot())
	elif e is InputEventKey and e.pressed and not e.echo:
		_key(e)


func _slot() -> Vector2:
	return CityView.grid(_world_mouse())


func _world_mouse() -> Vector2:
	return get_viewport().get_canvas_transform().affine_inverse() * _mouse


func _mouse_button(e: InputEventMouseButton) -> void:
	match e.button_index:
		MOUSE_BUTTON_WHEEL_UP, MOUSE_BUTTON_WHEEL_DOWN:
			if e.pressed:
				var before := _world_mouse()
				var z := _camera.zoom.x * (1.12 if e.button_index == MOUSE_BUTTON_WHEEL_UP else 1 / 1.12)
				_camera.zoom = Vector2.ONE * clampf(z, _least_zoom(), 4.0)
				# What lies under the mouse stays there.
				var middle := get_viewport_rect().size / 2
				_camera.position = before - (_mouse - middle) / _camera.zoom
				_clamp_camera()
		MOUSE_BUTTON_RIGHT, MOUSE_BUTTON_MIDDLE:
			_pan = e.pressed
		MOUSE_BUTTON_LEFT:
			if plan:
				_draw_with(e.pressed)
			elif e.pressed:
				var b := city.layout.building_at(Vector2i(_slot().floor()))
				choose(b.id if b else 0)


## Tools with a length begin when the button goes down. All strokes end when it goes up.
func _draw_with(pressed: bool) -> void:
	if hand.tool == "":
		return
	if pressed:
		hand.press(_slot())
		_aim(_slot(), true)
		return
	if not hand.drawing():
		return
	_aim(_slot(), true)
	hand.release()
	if hand.tool == "move" and hand.held == 0:
		var b := plan.now.building_at(Vector2i(_slot().floor()))
		hand.held = b.id if b else 0
		screen.refresh()
		_aim(_slot(), true)
		return
	if hand == architect:
		_place_preview(false)
		return
	if _aimed and _aimed.stroke and not _aimed.problem:
		plan.draw(_aimed.stroke)
		hand.held = 0
		hand.turn = 0
		refresh()
	_aim(_slot(), true)


func _place_preview(by_key: bool) -> void:
	if not plan or hand != architect:
		return
	if by_key and not architect.tracing:
		return
	if by_key:
		_aimed = architect.aim(_slot(), plan)
	if architect.place(plan, _aimed, by_key):
		refresh()
		_clear_aim()
		if architect.tracing:
			_aim(_slot(), true)


## Finds out what the hand would do here, and shows it.
func _aim(at: Vector2, anew := false) -> void:
	if plan == null or hand.tool == "" or menu_open:
		if _aimed or anew:
			_aimed = {}
			view.set_ghost({})
			screen.point("", Vector2.ZERO, false)
		return
	# Half slots are fine enough. Between them nothing can change.
	var fine := Vector3i(floori(at.x * 4), floori(at.y * 8), hand.turn)
	if anew or fine != _last_cell:
		_last_cell = fine
		_aimed = hand.aim(at, plan)
		view.set_ghost(_aimed)
	if hand == architect:
		screen.describe(_aimed, _mouse)
		return
	var words := ""
	if _aimed.stroke:
		if hand.tool == "part" and not _aimed.problem and _aimed.iron > 0:
			var b := plan.now.building(_aimed.stroke.id)
			if b.room == "":
				words = " It works only with a side room, or with a Hinge House beside it."
		if _aimed.problem:
			words = _aimed.problem.why
			if hand.tool == "floor" and not hand.drawing():
				words = "Drag from one end to the other"
		elif _aimed.iron > 0:
			words = "%d iron.%s" % [_aimed.iron, words] if words else "%d iron" % _aimed.iron
		elif _aimed.iron < 0:
			words = "%d iron back" % -_aimed.iron
		elif hand.tool == "take":
			words = "Gives nothing back. Its Danger stays."
		else:
			words = "Free"
	screen.point(words, _mouse, not _aimed.problem.is_empty())


func _key(e: InputEventKey) -> void:
	if e.keycode == KEY_F6:
		switch_builder()
		return
	if plan and hand == architect:
		match e.keycode:
			KEY_SPACE:
				_place_preview(true)
				return
			KEY_1, KEY_2, KEY_3, KEY_4:
				pick_tab(e.keycode - KEY_1)
				return
			KEY_Y:
				if e.ctrl_pressed or e.meta_pressed:
					undo(true)
				return
			KEY_ESCAPE:
				if architect.tracing:
					take_tool(hand.tool, hand.type)
					return
	match e.keycode:
		KEY_SPACE: end_shift()
		KEY_B: open_plan()
		KEY_ENTER, KEY_KP_ENTER: confirm_plan()
		KEY_R:
			hand.turn += 1
			_aim(_slot(), true)
		KEY_Z:
			if e.ctrl_pressed or e.meta_pressed:
				undo(e.shift_pressed and hand == architect)
		KEY_H:
			view_only = not view_only
			screen.refresh()
		KEY_F11:
			var full := DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN
			DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_MAXIMIZED if full else DisplayServer.WINDOW_MODE_FULLSCREEN)
		KEY_ESCAPE:
			if view_only:
				view_only = false
				screen.refresh()
			elif looked_at >= 0:
				look_at_person(-1)
			elif plan and hand.held:
				hand.held = 0
				_aim(_slot(), true)
			elif plan and hand.tool:
				take_tool("", "")
			elif plan and not plan.changed():
				close_plan()
			elif not plan:
				toggle_menu()


func _process(delta: float) -> void:
	view.sky.runs = not at_title and not menu_open
	if at_title or menu_open:
		return
	# A release over the dock does not reach _unhandled_input. Cancel the drag
	# and its preview, leaving a pinned tracing available for the next click.
	if plan and get_viewport().gui_get_hovered_control() != null:
		if not Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			hand.release()
		if not Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT) and not Input.is_mouse_button_pressed(MOUSE_BUTTON_MIDDLE):
			_pan = false
		if _aimed:
			if architect.tracing:
				screen.point("", _mouse, false)
			else:
				_clear_aim()
	var go := Vector2(
		float(Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT)) - float(Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT)),
		float(Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN)) - float(Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP)))
	if go:
		_camera.position += go * delta * 700 / _camera.zoom.x
		_clamp_camera()
		_aim(_slot())


## Far enough out that the painting still fills the window.
func _least_zoom() -> float:
	var s := get_viewport_rect().size
	return maxf(s.y / 941.0, s.x / (1672.0 + 2 * 576))


func _clamp_camera() -> void:
	_camera.zoom = Vector2.ONE * maxf(_camera.zoom.x, _least_zoom())
	var half := get_viewport_rect().size / 2 / _camera.zoom
	var layout := plan.now if plan else city.layout
	var left := -576.0 - (576.0 if layout.west > 2 else 0.0) - (576.0 if layout.west > 4 else 0.0)
	var right := 2248.0 + (576.0 if layout.east > 2 else 0.0) + (576.0 if layout.east > 4 else 0.0)
	_camera.position.x = clampf(_camera.position.x, left + half.x, right - half.x)
	_camera.position.y = clampf(_camera.position.y, half.y, 941 - half.y)


# --- Saved games. Place 0 is the one the game keeps by itself. ---

func save_name(save: Dictionary) -> String:
	return "Shift %d, %d buildings" % [save.data.shift, save.data.layout.buildings.size()]


func save_game(place: int) -> void:
	if trial:
		return
	if Saves.write(place, city.data()):
		trouble = ""
	else:
		var last := Saves.read(place)
		if last.state == "good":
			trouble = "The game could not be saved. The last good save is still there."
		elif last.unread:
			trouble = "The game could not be saved. The older save cannot be read just now, so nothing was written over it."
		else:
			trouble = "The game could not be saved, and there is no older save in this place."
	screen.refresh()


func load_game(place: int) -> void:
	var save := Saves.read(place)
	if save.state == "good":
		trial = false
		_enter(City.from_data(save.data))
