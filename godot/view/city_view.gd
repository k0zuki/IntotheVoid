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
var drafting := false
var chosen := 0               ## id of the building whose panel is open

var _time := 0.0
var _way := {}
var _reached := {}
var _glow: Array[CanvasItem] = []
var sky := Landscape.new()
var _trim := Trim.new()
var _wheels: Painter
var _stone := _material(1.0)   ## the light of the hour; lit openings keep their own
var _dark := _material(0.0)    ## the same for what nobody lights
var _unlit := _material(0.0)   ## and for walls whose lamps are out
var _busy := {}                ## ids of the buildings that work
var _pairs := {}               ## id of a Hinge House: the two it can join
var _street: Node2D
var _back: Node2D              ## what the picture adds behind, and in front
var _front: Painter
var _smoke: Painter
var _gate_back: Painter
var _gate_front: Painter
var _stairs: Painter
var _piers: Painter
var _floors: Painter
var _grid: Painter
var _houses: Node2D
var _lifts: Painter
var _marks: Painter
var _ghost: Painter
var _movers: Array = []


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


static func _material(glows: float, slit := Vector2(-1, -1)) -> ShaderMaterial:
	var m := ShaderMaterial.new()
	m.shader = load("res://view/stone.gdshader")
	m.set_shader_parameter("glows", glows)
	m.set_shader_parameter("slit", slit)
	return m


func _ready() -> void:
	_add(sky)
	sky.stones = [_stone, _dark, _unlit]
	for a: Array in [[Vector2(838, 330), Vector2(286, 515), .62], [Vector2(838, 306), Vector2(81, 368), .87]]:
		var light := _add(Node2D.new())
		var aura := Painter.new(func(on: Painter) -> void:
			on.draw_texture_rect(tex("parts/deck"), Rect2(a[0] - a[1], a[1] * 2), false, Color(1, 1, 1, a[2])))
		aura.material = ShaderMaterial.new()
		aura.material.shader = load("res://view/glow.gdshader")
		light.add_child(aura)
		_glow.append(light)
	var gate := _material(1.0, Vector2(139, 179) / 320.0)
	sky.stones.append(gate)
	for f: String in ["sky/gate-dim", "sky/gate-lit"]:
		var g := _sprite(self, f, Vector2(678, 0))
		g.material = gate
	_glow.append(get_child(-1))
	_street = _built(Node2D.new())
	var clip := Control.new()
	clip.position = Vector2(-4000, STREET_Y)
	clip.size = Vector2(10000, 700)
	clip.clip_contents = true
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_add(clip)
	sky.near.position.x = 4000
	clip.add_child(sky.near)
	var stair := _built(Node2D.new())
	_sprite(stair, "light/stair", Vector2(516, 574))
	_glow.append(_sprite(stair, "light/stair-glow", Vector2(516, 574)))
	var inlay: Array = art().inlays
	_sprite(stair, inlay[0], Vector2(inlay[1], inlay[2]))
	_gate_back = _built(Painter.new(func(on: Painter) -> void:
		_trim.arms(on)
		_trim.gate_back(on)))
	_back = _add(Node2D.new())
	_unlit.set_shader_parameter("lamps", 0.0)
	for lit: bool in [false, true]:
		var walls := Painter.new(_trim.behind.bind(lit))
		walls.material = _stone if lit else _unlit
		_back.add_child(walls)
	_piers = _built(Painter.new(_paint_piers))
	_floors = _built(Painter.new(_paint_floors))
	_grid = _add(Painter.new(_paint_grid))
	_houses = _add(Node2D.new())
	_front = _built(Painter.new(_trim.front))
	_smoke = _add(Painter.new(_trim.smoke))
	_smoke.material = _dark
	_wheels = _built(Painter.new(func(on: Painter) -> void:
		for w: Array in _trim.wheels():
			Trim.wheel(on, w, _time)))
	_gate_front = _built(Painter.new(_trim.gate_front))
	_stairs = _built(Painter.new(func(on: Painter) -> void:
		for s: Dictionary in layout.stairs:
			_stair(on, s, _new_tint(base and not base.stairs.has(s)))))
	_lifts = _built(Painter.new(_paint_lifts))
	_marks = _add(Painter.new(_paint_marks))
	_ghost = _add(Painter.new(_paint_ghost))


## Adds something that takes the light of the hour, with all that it holds.
func _built(n: CanvasItem) -> Node:
	n.material = _stone
	return _add(n)


func _add(n: Node) -> Node:
	add_child(n)
	return n


func _sprite(parent: Node, file: String, where: Vector2, flip := false) -> Sprite2D:
	var s := Sprite2D.new()
	s.texture = tex(file)
	s.centered = false
	s.position = where
	s.flip_h = flip
	s.use_parent_material = parent != self
	parent.add_child(s)
	return s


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
## then is the city as it would be once the plan is built.
func refresh(new_city: City, plan: Plan, then: City) -> void:
	city = new_city
	layout = plan.now if plan else city.layout
	base = plan.base if plan else null
	_reached = layout.reached()
	_way = layout.with_way()
	_make_street()
	_make_houses()
	# What works is asked of that later city, so that the
	# lights and the smoke say the same as the numbers.
	_busy.clear()
	_pairs.clear()
	for b: Dictionary in then.layout.buildings:
		if then.works(b, _way):
			_busy[b.id] = true
		if b.type == "hinge-house":
			_pairs[b.id] = then.hinge_pair(b)
	var lived := {}
	for b: Dictionary in layout.buildings:
		if _lived(b) and _way.has(b.id):
			lived[b.id] = true
	_trim.layered = drafting
	_trim.read(layout, _way, _busy, lived)
	# While one builds, the parts that matter must be seen.
	_back.modulate.a = 0.45 if plan else 1.0
	for p: CanvasItem in [_front, _smoke, _gate_front, _gate_back, _wheels]:
		p.modulate.a = 0.3 if plan else 1.0
	for p: CanvasItem in [_gate_back, _back.get_child(0), _back.get_child(1), _piers, _floors, _grid, _front, _smoke, _wheels, _gate_front, _stairs, _lifts, _marks, _ghost]:
		p.queue_redraw()
	set_mood(city.danger, city.purpose)


## The clouds rise with the Danger and the light fades with the Purpose (70).
func set_mood(danger: float, purpose: float) -> void:
	sky.near.position.y = roundf(lerpf(757, 643, clampf(danger / 100.0, 0, 1))) - STREET_Y
	for g in _glow:
		g.modulate.a = clampf(purpose / 10.0, 0, 1)


func set_ghost(g: Dictionary) -> void:
	ghost = g
	_ghost.queue_redraw()
	if drafting:
		_marks.queue_redraw()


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
	if _trim.joins.west or _trim.joins.east:
		_wheels.queue_redraw()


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
		house.material = _stone if _way.has(b.id) and _lived(b) else _dark
		_houses.add_child(house)
		var still := Painter.new(_paint_house.bind(b))
		house.add_child(still)
		var mover := Painter.new(_paint_mover.bind(b))
		house.add_child(mover)
		house.add_child(Painter.new(_paint_fitted.bind(b)))
		for part: Node2D in house.get_children():
			part.use_parent_material = true
		_movers.append([mover, art().buildings[b.type + "-" + b.variant].step, 0])
		_tint_new(house, base and (base.building(b.id).is_empty() or base.building(b.id).c != b.c or base.building(b.id).l != b.l))


func _lived(b: Dictionary) -> bool:
	return b.home == City.LIVED or (b.home == City.SHELL and _way.has(b.id))


func _works(b: Dictionary) -> bool:
	return _busy.has(b.id)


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
		var pair: Array = _pairs.get(b.id, [])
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


func _floor(on: Painter, cell: Vector2i, tint: Color) -> void:
	on.draw_texture_rect(tex("parts/deck"), Rect2(at(cell.x, cell.y), Vector2(CELL, 8)), false, tint)


func _bridge(on: Painter, b: Dictionary, tint: Color) -> void:
	on.draw_texture_rect(tex("parts/bridge"), Rect2(at(b.c, b.l) - Vector2(0, 7), Vector2(CELL * b.w, 16)), false, tint)


func _stair(on: Painter, s: Dictionary, tint: Color) -> void:
	var i := 0
	for cell in Layout.stair_cells(s):
		var r := Rect2(at(cell.x, cell.y) - Vector2(0, 53), Vector2(CELL, 64))
		var east := Layout.flight_rises(s, i)
		if not east:
			r.size.x = -CELL   # mirrored
		if s.d == 0 and i < s.h - 1:   # a landing where it turns
			on.draw_texture_rect(tex("parts/deck"), Rect2(at(cell.x, cell.y + 1) + Vector2(34 if east else -2, 0), Vector2(16, 6)), false, tint)
		on.draw_texture_rect(tex("parts/stair"), r, false, tint)
		i += 1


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

func _survey(on: Painter) -> void:
	var ink := Color("f5ddaf") if not Landscape.is_day(city.shift) else Color("302440")
	for wing: Array in [[layout.first_column(), Layout.WEST_LAST + 1], [Layout.EAST_FIRST, layout.last_column() + 1]]:
		var west: bool = wing[0] < Layout.GATE
		var outside: float = wing[0] - .36 if west else wing[1] + .36
		for l in Layout.HEIGHT + 1:
			var major := l % 3 == 0
			on.draw_line(at(wing[0], l), at(wing[1], l), Color(ink, .36 if major else .17), 1.2)
			if major:
				_sign(on, at(outside, l) + Vector2(0, 5), str(l), Look.CREAM)
		for c in range(wing[0], wing[1] + 1):
			on.draw_line(at(c, 0), at(c, Layout.HEIGHT), Color(ink, .17), 1)
			for l in range(0, Layout.HEIGHT + 1, 3):
				on.draw_line(at(c, l) + Vector2.UP * 3, at(c, l) + Vector2.DOWN * 3, Color(ink, .72), 1.5)
		for x in range(wing[0], wing[1]):
			if not layout.building_at(Vector2i(x, 0)):
				on.draw_line(at(x, 0) + Vector2(2, 0), at(x + 1, 0) - Vector2(2, 0), GOOD, 3)


func _brackets(on: Painter, b: Dictionary, color: Color) -> void:
	var size := Layout.size_of(b)
	var rect := Rect2(at(b.c, b.l + size.y), Vector2(size) * CELL).grow(4)
	for d in [Vector2(-1, -1), Vector2(1, -1), Vector2(1, 1), Vector2(-1, 1)]:
		var corner: Vector2 = rect.get_center() + rect.size * d * .5
		var points := PackedVector2Array([corner - Vector2(d.x * 17, 0), corner, corner - Vector2(0, d.y * 17)])
		on.draw_polyline(points, Look.NIGHT, 6)
		on.draw_polyline(points, color, 3)


func _tracing(on: Painter) -> void:
	var steps: Array = ghost.trace
	var pinned: bool = ghost.get("pinned", false)
	var labels: Array = []
	for i in steps.size():
		var s: Dictionary = steps[i]
		var current := pinned and i == 0
		var ink := GOOD if current or not pinned else GOLD
		var tint := Color(.81, 1.12, 1.04, .86 if current else .52)
		var badge := Vector2.ZERO
		match s.do:
			"building":
				var n := Numbers.building(s.type)
				_ghost_house(on, s.type, s.variant, s.c, s.l, tint, ink)
				badge = at(s.c + n.w * .5, s.l + n.h * .5)
			"pier":
				_pier(on, s, tint)
				_outline(on, s.c, s.a, 1, s.b - s.a, ink)
				badge = at(s.c + .5, (s.a + s.b) * .5)
			"floor":
				var x := mini(s.from, s.to)
				var end := maxi(s.from, s.to) + 1
				for c in range(x, end):
					_floor(on, Vector2i(c, s.l), tint)
				on.draw_line(at(x, s.l), at(end, s.l), ink, 4)
				badge = at((x + end) * .5, s.l)
		if current or not pinned:
			labels.append([badge, i + 1, ink])
	for label: Array in labels:
		var badge: Vector2 = label[0]
		on.draw_circle(badge, 14, Look.NIGHT, true, -1, true)
		on.draw_arc(badge, 13, 0, TAU, 32, label[2], 2, true)
		on.draw_string(Look.font(true), badge + Vector2(-11, 6), str(label[1]), HORIZONTAL_ALIGNMENT_CENTER, 22, 17, label[2])


func _paint_grid(on: Painter) -> void:
	if base == null:
		return
	if drafting:
		_survey(on)
		return
	# Dark before the day's sky, light before the night's.
	var line := Color(0.16, 0.13, 0.3, 0.3) if Landscape.is_day(city.shift) else Color(0.75, 0.8, 1, 0.17)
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
			if drafting and ghost.get("connected", []).any(func(h: Dictionary) -> bool: return h.id == b.id):
				_sign(on, at(b.c + s.x / 2.0, b.l + s.y * 0.5), "Will connect", GOOD)
				continue
			_sign(on, at(b.c + s.x / 2.0, b.l + s.y * 0.5), "No way yet")


func _sign(on: Painter, where: Vector2, text: String, color := WRONG) -> void:
	var font := Look.font(true)
	var w := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, 14).x
	on.draw_rect(Rect2(where - Vector2(w / 2 + 6, 15), Vector2(w + 12, 21)), Color(0.09, 0.08, 0.12, 0.9))
	on.draw_string(font, where - Vector2(w / 2, 0), text, HORIZONTAL_ALIGNMENT_LEFT, -1, 14, color)


func _paint_ghost(on: Painter) -> void:
	if ghost.is_empty() or ghost.stroke.is_empty():
		return
	if drafting:
		if ghost.has("trace"):
			_tracing(on)
			return
		for b: Dictionary in ghost.get("connected", []):
			_brackets(on, b, GOOD)
		for b: Dictionary in ghost.get("lost", []):
			_brackets(on, b, WRONG)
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
			_reach(on, s)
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
			_lift(on, s, tint, layout.levels_touched(s) if drafting else [])
			on.draw_rect(Rect2(at(s.g, s.b) - Vector2(17, 0), Vector2(34, (s.b - s.a) * CELL)), edge, false, 1.5)
		"street":
			var x := -98.0 - 192 * layout.west if s.side == "west" else 1582.0 + 192 * layout.east
			on.draw_texture(tex("street/span"), Vector2(x, 636), tint)
			on.draw_rect(Rect2(x, 636, 192, 40), edge, false, 1.5)
		"part":
			var b := layout.building(s.id)
			if b:
				var z := Layout.size_of(b)
				if drafting and not b.part:
					if b.room == "":
						on.draw_set_transform(at(b.c, b.l))
						var fitted := b.duplicate()
						fitted.part = true
						_paint_fitted(on, fitted)
						on.draw_set_transform(Vector2.ZERO)
					else:
						var v := "a" if int(b.id) % 2 else "b"
						var part: Dictionary = art().rooms[Numbers.part_of(b.type) + "-" + v]
						_crop(on, part.shell, at(Layout.room_column(b), b.l) - Vector2(0, 96), tint)
				_outline(on, b.c, b.l, z.x, z.y, edge)
				if drafting and b.room != "":
					_outline(on, Layout.room_column(b), b.l, 2, 2, edge)
				elif z.x == 4:
					_outline(on, b.c + 1, b.l + 1, 2, 1, edge)
		"room":
			var b := layout.building(s.id).duplicate()
			b.room = s.side
			var v := "a" if not drafting or int(b.id) % 2 else "b"
			var origin := at(Layout.room_column(b), b.l) - Vector2(0, 96)
			_crop(on, art().rooms["side-room-" + v].shell, origin, tint)
			if drafting and b.part:
				_crop(on, art().rooms[Numbers.part_of(b.type) + "-" + v].shell, origin, tint)
			_outline(on, Layout.room_column(b), b.l, 2, 2, edge)
		"take":
			_ghost_take(on, s)
	for cell: Vector2i in ghost.problem.get("cells", []):
		on.draw_rect(Rect2(at(cell.x, cell.y + 1), Vector2(CELL, CELL)).grow(-2), Color(WRONG, 0.35))


## How far a floor on this pier could go, and how far the next piers of its height are (106).
func _reach(on: Painter, p: Dictionary) -> void:
	var far: int = Numbers.all().pier.apart
	var me := at(p.c + .5, p.b)
	on.draw_dashed_line(at(maxi(p.c - far, layout.first_column()) + .5, p.b), at(mini(p.c + far, layout.last_column()) + .5, p.b), Color(GOOD, .8), 2, 8)
	for side: int in [-1, 1]:
		var best := 99
		for q: Dictionary in layout.piers:
			if q.b == p.b and signi(q.c - p.c) == side and layout.in_wing(q.c) and (q.c < Layout.GATE) == (p.c < Layout.GATE):
				best = mini(best, absi(q.c - p.c))
		if best == 99:
			for c: int in [p.c + side * far]:
				if layout.in_wing(c) and (c < Layout.GATE) == (p.c < Layout.GATE):
					on.draw_rect(Rect2(at(c, p.b), Vector2(CELL, CELL)), Color(GOOD, .5), false, 1.5)
			continue
		var color := GOOD if best <= far else WRONG
		var other := me + Vector2(side * best * CELL, 0)
		on.draw_line(me, other, color, 3)
		on.draw_circle(other, 5, color)
		_sign(on, (me + other) / 2 + Vector2(0, 24), "%d slots: a floor fits" % best if best <= far else "%d slots: too wide, one more pier between" % best, color)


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
