class_name Trim
extends RefCounted
## The masonry that grows by itself around what the player builds: walls under the floors,
## arches, terraces, greenery, water, smoke, and how the city joins the gate.
## It is only to be seen. Nothing here carries, blocks or costs anything.
## The measures come from art/source/weighhouse-parts/layout/shoulders.json and from
## "district" and "shoulder" in art/concepts/city-archive/Gate-growth.html.

const CELL := CityView.CELL
const STREET := CityView.STREET_Y
const BEHIND := Color(.68, .66, .7)

var layout: Layout
var layered := false
var way := {}
var busy := {}                 ## ids of the buildings that work
var lived := {}                ## ids of those with people in them and a way
var walls := {}                ## floor cells with masonry below them, down to the street
var runs: Array = []           ## {l, a, b} floors that hang together, columns a to b
var joins := {"west": [], "east": []}   ## {l, deck, pylon}, the lowest first


func read(of: Layout, with_way: Dictionary, working: Dictionary, with_people: Dictionary) -> void:
	layout = of
	way = with_way
	busy = working
	lived = with_people
	walls = _walls()
	runs = []
	var cells := layout.floors.keys()
	cells.sort_custom(func(a: Vector2i, b: Vector2i) -> bool: return a.y < b.y or (a.y == b.y and a.x < b.x))
	for c: Vector2i in cells:
		if runs and runs[-1].l == c.y and runs[-1].b == c.x - 1:
			runs[-1].b = c.x
		else:
			runs.append({"l": c.y, "a": c.x, "b": c.x})
	joins = {"west": [], "east": []}
	for r: Dictionary in runs:
		r.lit = layout.buildings.any(func(b: Dictionary) -> bool:
			return lived.has(b.id) and b.l == r.l and b.c >= r.a and b.c <= r.b)
		if r.b >= Layout.WEST_LAST - 1 and _walled(r.b - 3, r.b, r.l) and r.b <= Layout.WEST_LAST:
			joins.west.append({"l": r.l, "deck": CityView.at(r.b + 1, 0).x, "pylon": _pylon(r.l, true)})
		if r.a <= Layout.EAST_FIRST + 1 and _walled(r.a, r.a + 3, r.l) and r.a >= Layout.EAST_FIRST:
			joins.east.append({"l": r.l, "deck": CityView.at(r.a, 0).x, "pylon": _pylon(r.l, false)})


## Masonry comes with a building on an upper floor, not with piers or a bare floor (109).
## Where one has stood it stays, and it goes on through the floors below.
func _walls() -> Dictionary:
	var out := {}
	for cell: Vector2i in layout.floors:
		if layout.floors[cell] is int and layout.floors[cell] == Layout.WALLED:
			out[cell] = true
	for cell in layout.under_buildings():   # also while one only plans it
		out[cell] = true
	# From the top down, so that each floor knows what comes down from above.
	for l in range(Layout.HEIGHT, 0, -1):
		for cell: Vector2i in out.keys().filter(func(c: Vector2i) -> bool: return c.y == l):
			var next := cell + Vector2i(1, 0)   # a slit too narrow for any building is closed
			if layout.floors.has(next) and out.has(cell + Vector2i(2, 0)):
				out[next] = true
		for cell: Vector2i in out.keys().filter(func(c: Vector2i) -> bool: return c.y == l):
			for y in range(1, l):
				if layout.floors.has(Vector2i(cell.x, y)):
					out[Vector2i(cell.x, y)] = true
	return out


func _walled(from: int, to: int, l: int) -> bool:
	return range(from, to + 1).any(func(c: int) -> bool: return walls.has(Vector2i(c, l)))


## Where the sloping side of the gate stands at this level.
static func _pylon(l: float, west: bool) -> float:
	var line := [[0, 690], [3, 708], [5, 726], [8, 744], [12, 768]] if west \
		else [[0, 990], [3, 965], [5, 950], [8, 926], [10, 916], [12, 902]]
	for i in range(1, line.size()):
		if l <= line[i][0]:
			return lerpf(line[i - 1][1], line[i][1], (l - line[i - 1][0]) / (line[i][0] - line[i - 1][0]))
	return line[-1][1]


static func _put(on: Painter, file: String, x: float, y: float, w: float, h: float, flip := false, tint := Color.WHITE) -> void:
	on.draw_texture_rect(CityView.tex("trim/" + file), Rect2(x, y, -w if flip else w, h), false, tint)


static func _cut(on: Painter, file: String, from: Rect2, to: Rect2, tint := Color.WHITE) -> void:
	on.draw_texture_rect_region(CityView.tex("trim/" + file), to, from, tint)


func _floor_under(c: int, l: int) -> int:
	for y in range(l - 1, 0, -1):
		if layout.floors.has(Vector2i(c, y)):
			return y
	return 0


# --- Behind everything ---

## At the top of a high city an arm with weights reaches out on each side.
func arms(on: Painter) -> void:
	for west: bool in [true, false]:
		var top := 0
		for r: Dictionary in runs:
			if _walled(r.a, r.b, r.l) and ((r.a <= layout.first_column() + 4) if west else (r.b >= layout.last_column() - 4)):
				top = maxi(top, r.l)
		if top < 9:
			continue
		var flip := Transform2D(Vector2(1, 0), Vector2(0, 1), Vector2(-192.0 * layout.west, (10 - top) * CELL)) if west \
			else Transform2D(Vector2(-1, 0), Vector2(0, 1), Vector2(1676 + 192.0 * layout.east, (10 - top) * CELL))
		on.draw_set_transform_matrix(flip)
		_put(on, "landing-arch", 115, 119.5, 228, 135)
		_cut(on, "side-arch", Rect2(0, 0, 384, 294), Rect2(119, 169, 214, 78))
		_put(on, "balance", 20, 157, 120, 467)
		_cut(on, "landing-arch", Rect2(652, 96, 98, 216), Rect2(107, 165, 32, 89))
	on.draw_set_transform_matrix(Transform2D.IDENTITY)


func gate_back(on: Painter) -> void:
	for side: String in joins:
		var all: Array = joins[side]
		var west := side == "west"
		for j: Dictionary in all:
			var w := absf(j.pylon - j.deck) + 53
			var h := clampf(w * .7, 62, 89)
			_put(on, "landing-arch", j.deck - 50 if west else j.pylon - 3, STREET - j.l * CELL - .352 * h, w, h, not west)
		if all.size() < 2:
			continue
		# Galleries climb the gate as far as the floor below the highest one that reaches it.
		var upto: float = STREET - all[-2].l * CELL - 2
		if west:
			_leaning(on, Vector2(747, 158), -5.4, Rect2(-102, 0, 102, 485), upto, true)
		else:
			_leaning(on, Vector2(929, 177), 5.2, Rect2(0, 0, 148, 468), upto, false)
		for i in all.size() - 1:
			var y: float = STREET - all[i].l * CELL
			if west:
				_put(on, "terrace", all[i].pylon - 103, y + 21, 103, 100, true)
			else:
				_put(on, "terrace", all[i].pylon - 2, y + 30, 150, 104)
		var top: Dictionary = all[-1]
		if top.l >= 8:
			_put(on, "pylon-gallery", top.pylon - (84 if west else 2), STREET - top.l * CELL - 9, 86, 190, west)


func _leaning(on: Painter, origin: Vector2, degrees: float, box: Rect2, from_y: float, flip: bool) -> void:
	var cut := clampf(from_y - origin.y, 0, box.size.y)
	var im := CityView.tex("trim/pylon-gallery")
	on.draw_set_transform_matrix(Transform2D(Vector2(1, 0), Vector2(tan(deg_to_rad(degrees)), 1), origin))
	on.draw_texture_rect_region(im, Rect2(box.position.x, cut, -box.size.x if flip else box.size.x, box.size.y - cut),
		Rect2(0, im.get_height() * cut / box.size.y, im.get_width(), im.get_height() * (1 - cut / box.size.y)))
	on.draw_set_transform_matrix(Transform2D.IDENTITY)


## Walls with galleries under each floor, arches between its piers, terraces before them.
## Whoever moves or takes out a building finds them unchanged.
## Only their lamps go out when nobody lives on the floor (101).
func behind(on: Painter, lit: bool) -> void:
	for r: Dictionary in runs:
		if r.lit != lit:
			continue
		for c: int in range(r.a, r.b + 1).filter(func(k: int) -> bool: return walls.has(Vector2i(k, r.l))):
			var h: float = (r.l - _floor_under(c, r.l)) * CELL
			_cut(on, "gallery", Rect2(posmod(c + r.l, 4) * 192, 0, 192, minf(576, h * 4)), Rect2(CityView.at(c, r.l), Vector2(CELL, h)), BEHIND)
		for c in range(r.a, r.b - 1):
			if posmod(c + r.l, 5) == 0 and range(3).all(func(k: int) -> bool: return walls.has(Vector2i(c + k, r.l))):   # by the column, so that they stay when the floor grows
				var deep: int = range(3).map(func(k: int) -> int: return r.l - _floor_under(c + k, r.l)).min()
				if deep > 1:
					_put(on, "terrace", CityView.at(c, 0).x, STREET - r.l * CELL + 2, 3 * CELL, minf(deep * CELL - 2, 108), posmod(c, 2) == 1)
		var heads: Array = []
		for p: Dictionary in layout.piers:
			if p.b == r.l and p.c >= r.a and p.c <= r.b:
				heads.append(p.c)
		heads.sort()
		for i in range(1, heads.size()):
			if not range(heads[i - 1], heads[i] + 1).all(func(c: int) -> bool: return walls.has(Vector2i(c, r.l))):
				continue
			_cut(on, "side-arch", Rect2(0, 64, 384, 294),
				Rect2(CityView.at(heads[i - 1], r.l) + Vector2(10, 1), Vector2((heads[i] - heads[i - 1]) * CELL + 28, 40)))
	for b: Dictionary in layout.bridges if lit else []:
		_cut(on, "landing-arch", Rect2(45, 111, 668, 201), Rect2(CityView.at(b.c, b.l) - Vector2(3, 0), Vector2(b.w * CELL + 6, b.w * CELL * .33)))


# --- In front of the buildings ---

func front(on: Painter) -> void:
	for r: Dictionary in runs:
		var houses := layout.buildings.filter(func(b: Dictionary) -> bool: return b.l == r.l and b.c >= r.a and b.c <= r.b)
		if layered:
			_frontages(on, r, houses)
			continue
		var y: float = STREET - r.l * CELL
		for east: bool in [false, true]:
			var x := CityView.at(r.b + 1 if east else r.a, 0).x
			var room := 1000.0
			var last := {}
			for b: Dictionary in houses:   # no step hides a door
				var away := absf(CityView.at(b.c + Layout.size_of(b).x / 2.0, 0).x - x)
				if away < room:
					room = away
					last = b
			var w := minf(76, (r.b + 1 - r.a) * CELL / 2)   # the same width whatever stands there
			if w > room - 20 or room > 3 * CELL:   # only before a building that stands at this end
				continue
			_put(on, "terrace", x - w + 3 if east else x - 3, y - 26, w, 32, east)
			if last.type == "glasshouse" and busy.has(last.id):
				_put(on, "cascade", x - w - 15 if east else x - 21, y - 18, w + 36, 56, east)
			elif (int(r.l) + int(east)) % 2 == 0:
				_put(on, "stairfront", x - w if east else x - 6, y - 17, w + 8, 37, east)
		_water(on, r, houses)


## Follow occupied edges, even when the floor continues. Leave each door,
## mechanism and side room clear. Lifts and stairs draw over this layer.
func _frontages(on: Painter, r: Dictionary, houses: Array) -> void:
	var y: float = STREET - r.l * CELL
	for b: Dictionary in houses:
		if not lived.has(b.id):
			continue
		var width := Layout.size_of(b).x
		var green: bool = b.type == "glasshouse" and busy.has(b.id)
		var boxes: Array = Numbers.fronts()[b.type + "-" + b.variant]
		for east: bool in [false, true]:
			if b.room == ("right" if east else "left"):
				continue
			var edge: int = b.c + width if east else b.c
			var next := edge if east else edge - 1
			var beside := layout.building_at(Vector2i(next, b.l))
			if beside and (east or beside.l != b.l or beside.room == "right"):
				continue
			var space := width * CELL * .5
			for box: Array in boxes:
				if box[1] < .95:
					space = minf(space, (width - box[0] - box[2] if east else box[0]) * CELL - 9)
			if space < 24:
				continue
			var extra := 0.0 if beside else (39.0 if layout.ground(next, b.l) else 19.0)
			var w := space + extra
			var h := minf(45.0, w * (.35 if east else .48))
			var x := CityView.at(edge, b.l).x - (space if east else extra)
			_put(on, "terrace", x, y - h + 5, w, h, east)
			if green:
				_put(on, "cascade", x, y - h * .69, w, h, east)
			elif not beside and (edge + b.l) % 2 == 0:
				_put(on, "stairfront", x, y - h + 4, w, h + 12, east)
	# A waterfall needs a working building at the actual outside edge.
	var outer: int = r.a if r.a < Layout.GATE else r.b
	var source := layout.building_at(Vector2i(outer, r.l))
	if source and source.l == r.l and outer >= source.c and outer < source.c + Layout.size_of(source).x:
		_water(on, r, [source])


## Smoke rises from a Foundry at work, if nothing stands in its way.
func smoke(on: Painter) -> void:
	for b: Dictionary in layout.buildings:
		if busy.has(b.id) and b.type == "foundry":
			var s := Layout.size_of(b)
			if _free_above(b, s):
				var at := CityView.at(b.c, b.l)
				_put(on, "furnace-vents", at.x + 93, at.y - 198, 263, 138)


## Water falls from a high floor, if a Glasshouse at work stands at its outer end.
## It stops at the next floor below.
func _water(on: Painter, r: Dictionary, houses: Array) -> void:
	var west: bool = r.a < Layout.GATE
	var c: int = r.a if west else r.b
	var h: float = (r.l - _floor_under(c, r.l)) * CELL + 14
	if r.l < 4 or h < 110 or not houses:
		return
	var outer: Dictionary = houses.reduce(func(x: Dictionary, y: Dictionary) -> Dictionary:
		return x if (x.c < y.c) == west else y)
	if outer.type != "glasshouse" or not busy.has(outer.id):
		return
	var w := clampf(h * .33, 44, 100)
	var x := CityView.at(c if west else c + 1, 0).x
	_put(on, "spillway", x - w * .55 if west else x - w * .45, STREET - r.l * CELL - 14, w, h, not west)


func _free_above(b: Dictionary, s: Vector2i) -> bool:
	for c in range(b.c + 1, b.c + 8):
		for l in range(b.l + s.y, b.l + s.y + 4):
			if layout.floors.has(Vector2i(c, l)) or layout.building_at(Vector2i(c, l)):
				return false
	return true


func gate_front(on: Painter) -> void:
	for side: String in joins:
		var west := side == "west"
		for i: int in joins[side].size():
			var j: Dictionary = joins[side][i]
			var y: float = STREET - j.l * CELL
			_put(on, "landing", j.pylon - (20 if west else 4), y - 24, 24, 29, not west)
			if joins[side].size() > 1:
				_put(on, "stairfront" if i % 2 == 0 else "cascade", j.pylon - (104 if west else 2), y - 16, 106, 38 if i % 2 == 0 else 52, west)


## {centre, radius} of the wheel where a floor reaches the gate. As ChatGPT drew it, the
## eastern one hangs low, the western one higher, and it stays when the city grows above it.
func wheels() -> Array:
	var out: Array = []
	for side: String in joins:
		for j: Dictionary in joins[side]:
			if j.l >= (6 if side == "west" else 5):
				var r := clampf(absf(j.pylon - j.deck) * .42, 24, 42)
				out.append([Vector2((j.pylon + j.deck) / 2, STREET - j.l * CELL + r + 16), r, 1 if side == "west" else -1])
				break
	return out


static func wheel(on: Painter, w: Array, time: float) -> void:
	var k: float = w[1] / 215.0
	on.draw_set_transform(w[0], 0, Vector2(-k * w[2], k))   # its arm holds on to the floor
	on.draw_texture(CityView.tex("trim/bearing-bracket"), Vector2(-225, -224))
	on.draw_set_transform(w[0], time * .12 * w[2], Vector2.ONE * k)
	on.draw_texture(CityView.tex("trim/bearing-wheel"), Vector2(-225, -224))
	on.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
