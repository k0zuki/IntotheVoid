class_name CityView
extends Node2D
## Draws the city from a layout. Decides nothing.
## How the art fits together: art/source/weighhouse-parts/README.md and J-017/README.md.

const CELL := 48.0
const STREET_Y := 647.0
const ORIGIN_X := 94.0
const FINE := 0.25   ## the finished art is drawn four times larger
const GOOD := Color(0.62, 0.95, 0.85)
const WRONG := Color(1.0, 0.42, 0.34)
const GOLD := Color("f4b96c")

static var _art := {}
static var _loaded := {}

var layout: Layout
var base: Layout              ## the standing city while a plan is open
var city: City
var see_through := false      ## show the piers behind the buildings
var ghost := {}               ## {stroke, problem} under the mouse
var chosen := 0               ## id of the building whose panel is open

var _time := 0.0
var _way := {}
var _reached := {}
var _glow: Array[CanvasItem] = []
var _clouds: Node2D
var _scenery: Node2D
var _street: Node2D
var _arches: Painter
var _piers: Painter
var _floors: Painter
var _grid: Painter
var _houses: Node2D
var _lifts: Painter
var _marks: Painter
var _ghost: Painter
var _movers: Array = []


## A node that paints through a function.
class Painter extends Node2D:
	var paint: Callable
	func _init(p: Callable) -> void:
		paint = p
	func _draw() -> void:
		paint.call(self)


static func art() -> Dictionary:
	if _art.is_empty():
		_art = Numbers.load_json("res://art/art.json")
	return _art


static func tex(file: String) -> Texture2D:
	if not _loaded.has(file):
		_loaded[file] = load("res://art/%s.png" % file)
	return _loaded[file]


## The upper left corner of a slot line: where column c begins on level l.
static func at(c: float, l: float) -> Vector2:
	return Vector2(ORIGIN_X + c * CELL, STREET_Y - l * CELL)


## Slots, counted from the street upward, with decimals.
static func grid(p: Vector2) -> Vector2:
	return Vector2((p.x - ORIGIN_X) / CELL, (STREET_Y - p.y) / CELL)


func _ready() -> void:
	_scenery = _add(Node2D.new())
	_street = _add(Node2D.new())
	var clip := Control.new()
	clip.position = Vector2(-4000, STREET_Y)
	clip.size = Vector2(10000, 700)
	clip.clip_contents = true
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_add(clip)
	_clouds = Node2D.new()
	clip.add_child(_clouds)
	var stair := Node2D.new()
	_add(stair)
	_sprite(stair, "light/stair", Vector2(516, 574))
	_glow.append(_sprite(stair, "light/stair-glow", Vector2(516, 574)))
	var inlay: Array = art().inlays
	_sprite(stair, inlay[0], Vector2(inlay[1], inlay[2]))
	_arches = _add(Painter.new(_paint_arches))
	_piers = _add(Painter.new(_paint_piers))
	_floors = _add(Painter.new(_paint_floors))
	_grid = _add(Painter.new(_paint_grid))
	_houses = _add(Node2D.new())
	_lifts = _add(Painter.new(_paint_lifts))
	_marks = _add(Painter.new(_paint_marks))
	_ghost = _add(Painter.new(_paint_ghost))
	_make_scenery()


func _add(n: Node) -> Node:
	add_child(n)
	return n


func _sprite(parent: Node, file: String, where: Vector2, flip := false) -> Sprite2D:
	var s := Sprite2D.new()
	s.texture = tex(file)
	s.centered = false
	s.position = where
	s.flip_h = flip
	parent.add_child(s)
	return s


func _make_scenery() -> void:
	_sprite(_scenery, "light/sky", Vector2.ZERO)
	for i in 3:
		_sprite(_scenery, "light/west-horizon", Vector2(-576 * (i + 1), 0), i % 2 == 1)
		_sprite(_scenery, "light/east-horizon", Vector2(1672 + 576 * i, 0), i % 2 == 1)
		_sprite(_clouds, "clouds/west-bank", Vector2(-576 * (i + 1) + 4000, 0), i % 2 == 1)
		_sprite(_clouds, "clouds/east-bank", Vector2(1672 + 576 * i + 4000, 0), i % 2 == 1)
	_sprite(_clouds, "clouds/bank", Vector2(4000, 0))
	_glow.append(_sprite(_scenery, "light/sky-glow", Vector2.ZERO))


func _make_street() -> void:
	for n in _street.get_children():
		n.queue_free()
	var w := -192.0 * layout.west
	var e := 192.0 * layout.east
	_sprite(_street, "street/weight-west", Vector2(81 + w, 717))
	_sprite(_street, "street/weight-east", Vector2(1557 + e, 717))
	_sprite(_street, "street/old-vaults", Vector2(144, 636))
	for i in layout.west:
		_tint_new(_sprite(_street, "street/span", Vector2(-48 - 192 * i, 636)), base and i >= base.west)
		_sprite(_street, "street/channel", Vector2(-98 - 192 * i, 650))
	for i in layout.east:
		_tint_new(_sprite(_street, "street/span", Vector2(1532 + 192 * i, 636)), base and i >= base.east)
		_sprite(_street, "street/channel", Vector2(1579 + 192 * i, 650))
	_sprite(_street, "street/west-end", Vector2(80 + w, 636))
	_sprite(_street, "street/east-end", Vector2(1532 + e, 636))
	for centre: float in [97.0 + w, 1574.0 + e]:
		for off: float in [-2.7, 2.7]:
			var c := _sprite(_street, "street/cable", Vector2(centre + off - 1.5, 666))
			c.scale = Vector2(3.0 / c.texture.get_width(), 58.0 / c.texture.get_height())


func _tint_new(n: CanvasItem, is_new: bool) -> void:
	if is_new:
		n.modulate = Color(0.97, 1.08, 1.06, 0.82)


## Takes over the city, or a plan over it.
func refresh(new_city: City, plan: Plan) -> void:
	city = new_city
	layout = plan.now if plan else city.layout
	base = plan.base if plan else null
	_reached = layout.reached()
	_way = layout.with_way()
	_make_street()
	_make_houses()
	for p: CanvasItem in [_arches, _piers, _floors, _grid, _lifts, _marks, _ghost]:
		p.queue_redraw()
	set_mood(city.danger, city.purpose)


## The clouds rise with the Danger and the light fades with the Purpose (70).
func set_mood(danger: float, purpose: float) -> void:
	_clouds.position.y = roundf(lerpf(757, 643, clampf(danger / 100.0, 0, 1))) - STREET_Y
	for g in _glow:
		g.modulate.a = clampf(purpose / 10.0, 0, 1)


func set_ghost(g: Dictionary) -> void:
	ghost = g
	_ghost.queue_redraw()


func set_see_through(on: bool) -> void:
	see_through = on
	_houses.modulate.a = 0.45 if on else 1.0


func choose(id: int) -> void:
	chosen = id
	_marks.queue_redraw()


func _process(delta: float) -> void:
	_time += delta
	for m: Array in _movers:
		var step := int(_time * 1000 / m[1])
		if step != m[2]:
			m[2] = step
			m[0].queue_redraw()
	if layout and layout.lifts:
		_lifts.queue_redraw()


# --- Buildings ---

func _make_houses() -> void:
	for n in _houses.get_children():
		n.queue_free()
	_movers.clear()
	var order := layout.buildings.duplicate()
	# The upper ones first, so that the tips below cross in front (93).
	order.sort_custom(func(a: Dictionary, b: Dictionary) -> bool: return a.l > b.l or (a.l == b.l and a.c < b.c))
	for b: Dictionary in order:
		var house := Node2D.new()
		house.position = at(b.c, b.l)
		_houses.add_child(house)
		var still := Painter.new(_paint_house.bind(b))
		house.add_child(still)
		var mover := Painter.new(_paint_mover.bind(b))
		house.add_child(mover)
		house.add_child(Painter.new(_paint_fitted.bind(b)))
		_movers.append([mover, art().buildings[b.type + "-" + b.variant].step, 0])
		_tint_new(house, base and (base.building(b.id).is_empty() or base.building(b.id).c != b.c or base.building(b.id).l != b.l))


func _lived(b: Dictionary) -> bool:
	return b.home == City.LIVED or (b.home == City.SHELL and _way.has(b.id))


func _works(b: Dictionary) -> bool:
	return b.jobs.size() > 0 and _way.has(b.id)


func _paint_house(on: Painter, b: Dictionary) -> void:
	var key: String = b.type + "-" + b.variant
	_layer(on, key, "shell")
	if _way.has(b.id):
		if _lived(b):
			_layer(on, key, "windows")
		_layer(on, key, "door")
		if _works(b):
			_layer(on, key, "work-light")
	if b.room != "":
		var v := "a" if int(b.id) % 2 else "b"
		var s: float = Layout.room_column(b) - b.c
		for k: String in ["shell", "light"]:
			if k == "shell" or (_lived(b) and _way.has(b.id)):
				_crop(on, art().rooms["side-room-" + v][k], Vector2(s * CELL, -96))
				if b.part:
					_crop(on, art().rooms[Numbers.part_of(b.type) + "-" + v][k], Vector2(s * CELL, -96))


func _layer(on: Painter, key: String, layer: String) -> void:
	var a: Dictionary = art().buildings[key]
	_crop(on, a.layers[layer], Vector2(0, -a.size[1] * FINE))


static func _crop(on: CanvasItem, c: Array, origin: Vector2, tint := Color.WHITE) -> void:
	on.draw_texture_rect(tex(c[0]), Rect2(origin + Vector2(c[1], c[2]) * FINE, Vector2(c[3], c[4]) * FINE), false, tint)


func _paint_mover(on: Painter, b: Dictionary) -> void:
	var key: String = b.type + "-" + b.variant
	var a: Dictionary = art().buildings[key]
	var form: Dictionary = art().forms[b.type]
	var lit := _way.has(b.id) and _lived(b)
	var pose := int(form.rest)
	var moving := _works(b) and not city.fallen
	if b.type == "hinge-house":
		moving = "turn" in b.jobs
		var pair := city.hinge_pair(b) if layout == city.layout else []
		pose = 15 if pair and pair[1].id == b.faces else 0
	elif lit and not moving:
		_layer(on, key, "mechanism")
		return
	if moving:
		var order: Array = art().sequence
		pose = int(order[int(_time * 1000 / a.step) % order.size()])
	var size := Vector2(form.frame[0], form.frame[1])
	var from := Vector2(pose % int(form.columns), floori(pose / form.columns)) * size
	var origin := Vector2(a.motion[0], a.motion[1] - a.size[1]) * FINE
	on.draw_texture_rect_region(tex("moving/%s-%s" % [b.type, "working" if lit else "unlit"]),
		Rect2(origin, size * FINE), Rect2(from, size))


func _paint_fitted(on: Painter, b: Dictionary) -> void:
	if not b.part or b.room != "":
		return
	var a: Dictionary = art().buildings[b.type + "-" + b.variant]
	var f: Dictionary = art().fittings["%s-%s--%s-%s" % [b.type, b.variant, Numbers.part_of(b.type), "a" if int(b.id) % 2 else "b"]]
	var origin := Vector2(a.socket[0], a.socket[1] - a.size[1]) * FINE
	_crop(on, f.shell, origin)
	if _way.has(b.id) and _lived(b):
		_crop(on, f.light, origin)


# --- Connecting parts ---

func _paint_arches(on: Painter) -> void:
	# Where a floor reaches the edge of the wing, an arch leads to the pylon (90).
	# It is only to be seen and carries nothing.
	for cell: Vector2i in layout.floors:
		var y := STREET_Y - cell.y * CELL
		var t := (STREET_Y - y) / 480.0
		if cell.x == Layout.WEST_LAST:
			_arch(on, 670, lerpf(686, 758, t), y, false)
		elif cell.x == Layout.EAST_FIRST:
			_arch(on, lerpf(988, 915, t), 1006, y, true)


func _arch(on: Painter, x0: float, x1: float, y: float, flip: bool) -> void:
	if x1 - x0 < 30:
		return
	var t := tex("parts/landing-arch")
	var w := x1 - x0 + 24
	var h := w * 0.66
	var r := Rect2(x0 - 20, y - h * 0.36, w, h)
	if flip:
		r = Rect2(x1 + 20 - w, r.position.y, -w, h)   # a negative width mirrors it
	on.draw_texture_rect(t, r, false)


func _paint_piers(on: Painter) -> void:
	for p: Dictionary in layout.piers:
		_pier(on, p, _new_tint(base and not base.piers.has(p)))


func _new_tint(is_new: bool) -> Color:
	return Color(0.95, 1.08, 1.06, 0.88) if is_new else Color.WHITE


func _pier(on: Painter, p: Dictionary, tint: Color) -> void:
	var top := at(p.c, p.b)
	var h: float = (p.b - p.a) * CELL
	var head := 25.0 if p.b - p.a == 1 else 49.0
	var foot := 10.0 if p.b - p.a == 1 else 21.0
	on.draw_texture_rect(tex("parts/pier-shaft"), Rect2(top.x, top.y + head - 1, CELL, h - head - foot + 2), false, tint)
	on.draw_texture_rect(tex("parts/pier-foot"), Rect2(top.x, top.y + h - foot, CELL, foot), false, tint)
	on.draw_texture_rect(tex("parts/pier-head"), Rect2(top.x, top.y, CELL, head), false, tint)


func _paint_floors(on: Painter) -> void:
	for cell: Vector2i in layout.floors:
		_floor(on, cell, _new_tint(base and not base.floors.has(cell)))
	for b: Dictionary in layout.bridges:
		_bridge(on, b, _new_tint(base and not base.bridges.has(b)))
	for s: Dictionary in layout.stairs:
		_stair(on, s, _new_tint(base and not base.stairs.has(s)))


func _floor(on: Painter, cell: Vector2i, tint: Color) -> void:
	on.draw_texture_rect(tex("parts/deck"), Rect2(at(cell.x, cell.y), Vector2(CELL, 8)), false, tint)


func _bridge(on: Painter, b: Dictionary, tint: Color) -> void:
	on.draw_texture_rect(tex("parts/bridge"), Rect2(at(b.c, b.l) - Vector2(0, 7), Vector2(CELL * b.w, 16)), false, tint)


func _stair(on: Painter, s: Dictionary, tint: Color) -> void:
	for cell in Layout.stair_cells(s):
		var r := Rect2(at(cell.x, cell.y) - Vector2(0, 53), Vector2(CELL, 64))
		if s.d < 0:
			r.size.x = -CELL   # mirrored
		on.draw_texture_rect(tex("parts/stair"), r, false, tint)


func _paint_lifts(on: Painter) -> void:
	for f: Dictionary in layout.lifts:
		_lift(on, f, _new_tint(base and not base.lifts.has(f)), layout.levels_touched(f))


func _lift(on: Painter, f: Dictionary, tint: Color, stops: Array) -> void:
	var o := at(f.g, f.a)
	var h: float = (f.b - f.a) * CELL
	var guide := tex("parts/lift-guide")
	# Whole pieces of the guide from the foot upward, the last one cut off.
	var done := 0.0
	var piece := guide.get_height() * FINE * 34.0 / 48.0
	while done < h + 11:
		var part := minf(piece, h + 11 - done)
		on.draw_texture_rect_region(guide, Rect2(o.x - 17, o.y - done - part, 34, part),
			Rect2(0, guide.get_height() * (1 - part / piece), guide.get_width(), guide.get_height() * part / piece), tint)
		done += part
	on.draw_texture_rect(tex("parts/lift-head"), Rect2(o.x - 18, o.y - h - 21, 36, 10), false, tint)
	on.draw_texture_rect(tex("parts/lift-foot"), Rect2(o.x - 18, o.y - 7, 36, 7), false, tint)
	for l: int in stops:
		on.draw_texture_rect(tex("parts/lift-stop"), Rect2(o.x - 17, at(0, l).y - 1, 34, 4), false, tint)
	# The car rests at each end and glides between them.
	var run := h / 26.0
	var t := fmod(_time + f.g * 1.7, 2 * (run + 2.5))
	var up := clampf(t / run, 0, 1) if t < run + 2.5 else 1 - clampf((t - run - 2.5) / run, 0, 1)
	var y := -h * smoothstep(0, 1, up)
	on.draw_texture_rect(tex("parts/lift-cable"), Rect2(o.x - .5, o.y - h - 14, 1, h + y + 1), false, tint)
	for car: String in ["parts/lift-car", "parts/lift-car-light"]:
		on.draw_texture_rect(tex(car), Rect2(o.x - 15, o.y + y - 19, 30, 19), false, tint)


# --- What one sees only while building ---

func _paint_grid(on: Painter) -> void:
	if base == null:
		return
	var line := Color(0.16, 0.13, 0.3, 0.3)
	for wing: Array in [[layout.first_column(), Layout.WEST_LAST + 1], [Layout.EAST_FIRST, layout.last_column() + 1]]:
		for l in Layout.HEIGHT + 1:
			on.draw_line(at(wing[0], l), at(wing[1], l), line, 1)
		for c in range(wing[0], wing[1] + 1):
			on.draw_line(at(c, 0), at(c, Layout.HEIGHT), line, 1)


func _paint_marks(on: Painter) -> void:
	if base == null:
		var b := layout.building(chosen) if layout else {}
		if b:
			var s := Layout.size_of(b)
			on.draw_rect(Rect2(at(b.c, b.l + s.y), Vector2(s) * CELL).grow(3), GOLD, false, 2)
		return
	# A gold line where people can walk, a red one where nobody gets.
	for cell: Vector2i in layout.floors:
		on.draw_line(at(cell.x, cell.y) + Vector2(1, -1), at(cell.x + 1, cell.y) + Vector2(-1, -1),
			Color(GOLD, 0.9) if _reached.has(cell) else Color(WRONG, 0.9), 2)
	# A small mark above each pier, because the buildings hide it.
	for p: Dictionary in layout.piers:
		var m := at(p.c + .5, p.b)
		on.draw_colored_polygon([m + Vector2(-5, -8), m + Vector2(5, -8), m + Vector2(0, -2)], Color(0.55, 0.85, 0.95, 0.95))
	for b: Dictionary in layout.buildings:
		if not _way.has(b.id):
			var s := Layout.size_of(b)
			_sign(on, at(b.c + s.x / 2.0, b.l + s.y * 0.5), "No way yet")


func _sign(on: Painter, where: Vector2, text: String) -> void:
	var font := Look.font(true)
	var w := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, 14).x
	on.draw_rect(Rect2(where - Vector2(w / 2 + 6, 15), Vector2(w + 12, 21)), Color(0.09, 0.08, 0.12, 0.9))
	on.draw_string(font, where - Vector2(w / 2, 0), text, HORIZONTAL_ALIGNMENT_LEFT, -1, 14, WRONG)


func _paint_ghost(on: Painter) -> void:
	if ghost.is_empty() or ghost.stroke.is_empty():
		return
	var s: Dictionary = ghost.stroke
	var wrong: bool = not ghost.problem.is_empty()
	var tint := Color(1, 0.5, 0.45, 0.75) if wrong else Color(0.75, 1.1, 1.0, 0.85)
	var edge := WRONG if wrong else GOOD
	match s.do:
		"building":
			_ghost_house(on, s.type, s.variant, s.c, s.l, tint, edge)
		"move", "swap":
			var b := layout.building(s.id)
			_ghost_house(on, b.type, b.variant, s.c, s.l, tint, edge)
			if b.room != "":
				var moved := b.duplicate()
				moved.c = s.c
				moved.l = s.l
				_outline(on, Layout.room_column(moved), s.l, 2, 2, edge)
		"pier":
			_pier(on, s, tint)
			_outline(on, s.c, s.a, 1, s.b - s.a, edge)
		"floor":
			for c in range(mini(s.from, s.to), maxi(s.from, s.to) + 1):
				_floor(on, Vector2i(c, s.l), tint)
			var c0 := mini(s.from, s.to)
			on.draw_rect(Rect2(at(c0, s.l), Vector2((maxi(s.from, s.to) + 1 - c0) * CELL, 8)), edge, false, 1.5)
		"bridge":
			_bridge(on, s, tint)
			on.draw_rect(Rect2(at(s.c, s.l) - Vector2(0, 7), Vector2(s.w * CELL, 16)), edge, false, 1.5)
		"stair":
			_stair(on, s, tint)
			for cell in Layout.stair_cells(s):
				_outline(on, cell.x, cell.y, 1, 1, edge)
		"lift":
			_lift(on, s, tint, [])
			on.draw_rect(Rect2(at(s.g, s.b) - Vector2(17, 0), Vector2(34, (s.b - s.a) * CELL)), edge, false, 1.5)
		"street":
			var x := -98.0 - 192 * layout.west if s.side == "west" else 1582.0 + 192 * layout.east
			on.draw_texture(tex("street/span"), Vector2(x, 636), tint)
			on.draw_rect(Rect2(x, 636, 192, 40), edge, false, 1.5)
		"part":
			var b := layout.building(s.id)
			if b:
				var z := Layout.size_of(b)
				_outline(on, b.c, b.l, z.x, z.y, edge)
				if z.x == 4:
					_outline(on, b.c + 1, b.l + 1, 2, 1, edge)
		"room":
			var b := layout.building(s.id).duplicate()
			b.room = s.side
			_crop(on, art().rooms["side-room-a"].shell, at(Layout.room_column(b), b.l) - Vector2(0, 96), tint)
			_outline(on, Layout.room_column(b), b.l, 2, 2, edge)
		"take":
			_ghost_take(on, s)
	for cell: Vector2i in ghost.problem.get("cells", []):
		on.draw_rect(Rect2(at(cell.x, cell.y + 1), Vector2(CELL, CELL)).grow(-2), Color(WRONG, 0.35))


func _ghost_house(on: Painter, type: String, v: String, c: int, l: int, tint: Color, edge: Color) -> void:
	var a: Dictionary = art().buildings[type + "-" + v]
	for k: String in ["shell", "windows", "door", "mechanism"]:
		_crop(on, a.layers[k], at(c, l) - Vector2(0, a.size[1] * FINE), tint)
	var n := Numbers.building(type)
	_outline(on, c, l, n.w, n.h, edge)


func _outline(on: Painter, c: int, l: int, w: int, h: int, color: Color) -> void:
	on.draw_rect(Rect2(at(c, l + h), Vector2(w, h) * CELL), color, false, 2)


func _ghost_take(on: Painter, s: Dictionary) -> void:
	var color := WRONG if ghost.problem else GOLD
	match s.what:
		"building":
			var b := layout.building(s.id)
			var z := Layout.size_of(b)
			_outline(on, b.c, b.l, z.x, z.y, color)
		"room":
			var b := layout.building(s.id)
			_outline(on, Layout.room_column(b), b.l, 2, 2, color)
		"floor":
			var c0 := mini(s.from, s.to)
			on.draw_rect(Rect2(at(c0, s.l), Vector2((maxi(s.from, s.to) + 1 - c0) * CELL, 8)).grow(2), color, false, 2)
		"pier":
			var p: Dictionary = layout.piers[s.index]
			_outline(on, p.c, p.a, 1, p.b - p.a, color)
		"bridge":
			var b: Dictionary = layout.bridges[s.index]
			on.draw_rect(Rect2(at(b.c, b.l) - Vector2(0, 7), Vector2(b.w * CELL, 16)), color, false, 2)
		"stair":
			for cell in Layout.stair_cells(layout.stairs[s.index]):
				_outline(on, cell.x, cell.y, 1, 1, color)
		"lift":
			var f: Dictionary = layout.lifts[s.index]
			on.draw_rect(Rect2(at(f.g, f.b) - Vector2(17, 21), Vector2(34, (f.b - f.a) * CELL + 21)), color, false, 2)
		"street":
			var x := -98.0 - 192 * (layout.west - 1) if s.side == "west" else 1582.0 + 192 * (layout.east - 1)
			on.draw_rect(Rect2(x, 636, 192, 60), color, false, 2)
