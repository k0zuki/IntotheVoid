class_name Hand
extends RefCounted
## Turns the mouse into strokes of a plan. Every tool offers the strokes that are
## possible close to the mouse, the best first. The plan says which one is allowed.

var tool := ""           ## building, move, pier, floor, bridge, stair, lift, street, part, room, take
var type := ""           ## for a building: which one
var held := 0            ## for moving: the building in the hand
var turn := 0            ## R goes on to the next possibility
var pier_high := 3
var _start := Vector2.INF  ## where the mouse button went down, in slots


func take_up(new_tool: String, new_type := "") -> void:
	tool = new_tool
	type = new_type
	held = 0
	turn = 0
	_start = Vector2.INF


func press(at: Vector2) -> void:
	_start = at


func release() -> void:
	_start = Vector2.INF


func drawing() -> bool:
	return _start != Vector2.INF


## The stroke that fits best here, with what is wrong about it.
func aim(at: Vector2, plan: Plan) -> Dictionary:
	var all := _offers(at, plan)
	if all.is_empty():
		return {"stroke": {}, "problem": {}, "iron": 0}
	if tool in ["take", "building", "move"]:
		# What the mouse points at stays the target, also when it is refused. So one
		# sees what is in the way. R goes on to what lies behind it.
		var s: Dictionary = all[turn % all.size() if tool == "take" else 0]
		var a := plan.attempt(s)
		return {"stroke": s, "problem": a.problem, "iron": plan.cost_of(a.layout) - plan.iron()}
	var right: Array = []
	var first := {}
	for s: Dictionary in all:
		var a := plan.attempt(s)
		var o := {"stroke": s, "problem": a.problem, "iron": plan.cost_of(a.layout) - plan.iron()}
		if a.problem.is_empty():
			right.append(o)
		elif first.is_empty():
			first = o
	if right.is_empty():
		return first
	return right[turn % right.size()] if tool in ["stair", "lift", "room"] else right[0]


func hint() -> String:
	match tool:
		"building": return "Click to place. Under it there must be street or floor."
		"move": return "Click a building, then its new place. Two of the same width can change places." if held == 0 else "Click the new place. Moving is free."
		"pier": return "Press at the bottom and drag up, 1 to 3 high. A floor needs two piers of the same height, at most 4 slots apart."
		"floor": return "Drag over the tops of your piers. They may be 4 slots apart, and the floor reaches 1 slot beyond the last one."
		"bridge": return "Click into a gap of up to 3 slots between two floors."
		"stair": return "It runs in front of the buildings. Click between two floors, up to 3 levels apart. R shows the other possibilities."
		"lift": return "Click on a line that touches two floors, or drag from one to the other, up to 6 levels."
		"street": return "Click at the end of the street to add 4 slots."
		"part": return "Click a Glasshouse for a small bed, or an Archive for the Academy. Click again to take it out."
		"room": return "Click beside a Glasshouse or an Archive. Its added part moves in, and both work at once."
		"take": return "Click what you want to take out. R goes to the thing behind it. Parts give their iron back, buildings do not."
	return ""


func _offers(at: Vector2, plan: Plan) -> Array:
	var n := plan.now
	match tool:
		"building":
			var size := Numbers.building(type)
			var v := plan.next_variant(type)
			return _places(at, size.w, size.h, n).map(func(p: Vector2i) -> Dictionary:
				return {"do": "building", "type": type, "variant": v, "c": p.x, "l": p.y})
		"move": return _moves(at, n)
		"pier": return _piers(at, n)
		"floor": return _floors(at, n)
		"bridge": return _bridges(at, n)
		"stair": return _stairs(at, n)
		"lift": return _lifts(at, n)
		"street": return [{"do": "street", "side": "west" if at.x < Layout.GATE else "east"}]
		"part":
			var b := n.building_at(Vector2i(at.floor()))
			if b and Numbers.part_of(b.type) != "":
				return [{"do": "part", "id": b.id}]
		"room": return _rooms(at, n)
		"take": return _things(at, n)
	return []


## Corners less than one slot away: first those with street or floor under the whole
## width, then the nearest. If two are equally near, the one closer to the gate,
## then the lower one.
func _places(at: Vector2, w: int, h: int, n: Layout) -> Array:
	var want := at - Vector2(w, h) / 2
	want.y = maxf(want.y, 0)
	var out: Array = []
	for c in [floori(want.x), ceili(want.x)]:
		for l in [floori(want.y), ceili(want.y)]:
			if not Vector2i(c, l) in out:
				out.append(Vector2i(c, l))
	var stands := func(p: Vector2i) -> bool:
		return range(w).all(func(i: int) -> bool: return n.ground(p.x + i, p.y))
	out.sort_custom(func(a: Vector2i, b: Vector2i) -> bool:
		if stands.call(a) != stands.call(b):
			return stands.call(a)
		var da := want.distance_to(a)
		var db := want.distance_to(b)
		if not is_equal_approx(da, db):
			return da < db
		var ga := absi(a.x - Layout.GATE)
		var gb := absi(b.x - Layout.GATE)
		return ga < gb if ga != gb else a.y < b.y)
	return out


func _moves(at: Vector2, n: Layout) -> Array:
	if held == 0:
		return []
	var b := n.building(held)
	if b.is_empty():
		return []
	var s := Layout.size_of(b)
	var out := _places(at, s.x, s.y, n).map(func(p: Vector2i) -> Dictionary:
		return {"do": "move", "id": held, "c": p.x, "l": p.y})
	var under := n.building_at(Vector2i(at.floor()))
	if under and under.id != held:
		out.push_front({"do": "swap", "id": held, "other": under.id, "c": under.c, "l": under.l})
	return out


func _piers(at: Vector2, n: Layout) -> Array:
	var from := _start if drawing() else at
	var c := floori(from.x)
	var a := 0
	for l in range(floori(from.y), 0, -1):
		if n.floors.has(Vector2i(c, l)):
			a = l
			break
	var high := pier_high
	if drawing() and absf(at.y - _start.y) > 0.3:
		high = clampi(ceili(at.y) - a, 1, Numbers.all().pier.high)
		pier_high = high
	return [{"do": "pier", "c": c, "a": a, "b": a + high}]


func _floors(at: Vector2, n: Layout) -> Array:
	var from := _start if drawing() else at
	var l := _level_near(from, func(level: int) -> bool:
		return n.piers.any(func(p: Dictionary) -> bool: return p.b == level and absf(p.c + .5 - from.x) < 4))
	return [{"do": "floor", "from": floori(from.x), "to": floori(at.x), "l": maxi(l, 1)}]


## The nearest level less than one slot away that suits, otherwise simply the nearest.
func _level_near(at: Vector2, suits: Callable) -> int:
	var near := roundi(at.y)
	var other := floori(at.y) if near > at.y else ceili(at.y)
	return other if not suits.call(near) and suits.call(other) else near


func _bridges(at: Vector2, n: Layout) -> Array:
	var out: Array = []
	var c := floori(at.x)
	var near := roundi(at.y)
	for l: int in [near, floori(at.y), ceili(at.y)]:
		if l < 1 or n.floors.has(Vector2i(c, l)):
			continue
		var a := c
		var b := c
		while c - a < 3 and not n.floors.has(Vector2i(a - 1, l)):
			a -= 1
		while b - c < 3 and not n.floors.has(Vector2i(b + 1, l)):
			b += 1
		if n.floors.has(Vector2i(a - 1, l)) and n.floors.has(Vector2i(b + 1, l)):
			out.append({"do": "bridge", "c": a, "w": b - a + 1, "l": l})
	if out.is_empty():
		out.append({"do": "bridge", "c": c, "w": 1, "l": maxi(near, 1)})
	return out


func _stairs(at: Vector2, n: Layout) -> Array:
	var out: Array = []
	var cell := Vector2i(at.floor())
	cell.y = maxi(cell.y, 0)
	for h in range(1, Numbers.all().stair.high + 1):
		for d: int in ([0] if type == "straight" else [1, -1]):
			for i in h:
				var c := cell.x - i * d
				var l := cell.y - i
				if l < 0 or not n.ground(c + h * d, l + h):
					continue
				if n.ground(c, l) or n.ground(c - d, l):
					out.append({"do": "stair", "c": c, "l": l, "h": h, "d": d})
	if out.is_empty():
		out.append({"do": "stair", "c": cell.x, "l": cell.y, "h": 1, "d": 0 if type == "straight" else 1 if turn % 2 == 0 else -1})
	return out


func _lifts(at: Vector2, n: Layout) -> Array:
	var out: Array = []
	var from := _start if drawing() else at
	var near := roundi(from.x)
	for g: int in [near, floori(from.x), ceili(from.x)]:
		var levels: Array[int] = []
		for l in Layout.HEIGHT:
			if n.ground(g - 1, l) or n.ground(g, l):
				levels.append(l)
		if levels.size() < 2:
			continue
		var low := levels[0]
		var top := levels[-1]
		if drawing() and absf(at.y - _start.y) > 0.5:
			low = _closest(levels, minf(at.y, _start.y))
			top = _closest(levels, maxf(at.y, _start.y))
			if top > low:
				out.append({"do": "lift", "g": g, "a": low, "b": top})
			continue
		# The stretch between the floor below the mouse and the one above it.
		for l in levels:
			if l <= at.y:
				low = l
		for i in range(levels.size() - 1, -1, -1):
			if levels[i] > low:
				top = levels[i]
		if top == low:
			low = levels[-2]
		for a in levels:
			for b in levels:
				if b > a and a <= low and b >= top:
					out.append({"do": "lift", "g": g, "a": a, "b": b})
		out.sort_custom(func(x: Dictionary, y: Dictionary) -> bool: return x.b - x.a < y.b - y.a)
		if out:
			break
	if out.is_empty():
		out.append({"do": "lift", "g": near, "a": maxi(floori(from.y), 0), "b": maxi(floori(from.y), 0) + 2})
	return out


func _closest(levels: Array[int], y: float) -> int:
	var best := levels[0]
	for l in levels:
		if absf(l - y) < absf(best - y):
			best = l
	return best


func _rooms(at: Vector2, n: Layout) -> Array:
	var cell := Vector2i(at.floor())
	var out: Array = []
	for b: Dictionary in n.buildings:
		if Numbers.part_of(b.type) == "":
			continue
		for side: String in ["left", "right"]:
			var with := b.duplicate()
			with.room = side
			if cell in Layout.room_cells(with):
				out.push_front({"do": "room", "id": b.id, "side": side})
			elif cell in Layout.cells_of(b):
				out.append({"do": "room", "id": b.id, "side": side})
	return out


## Everything under the mouse that could be taken out, from front to back.
func _things(at: Vector2, n: Layout) -> Array:
	var cell := Vector2i(at.floor())
	var level := roundi((_start if drawing() else at).y)
	var out: Array = []
	if drawing() and floori(_start.x) != cell.x and n.floors.has(Vector2i(floori(_start.x), level)):
		return [{"do": "take", "what": "floor", "from": floori(_start.x), "to": cell.x, "l": level}]
	if n.floors.has(Vector2i(cell.x, level)) and absf(at.y - level) < 0.16:
		out.append({"do": "take", "what": "floor", "from": cell.x, "to": cell.x, "l": level})
	for i in n.lifts.size():
		var f: Dictionary = n.lifts[i]
		if absf(at.x - f.g) < 0.36 and at.y > f.a and at.y < f.b + 0.4:
			out.append({"do": "take", "what": "lift", "index": i})
	for i in n.stairs.size():
		if cell in Layout.stair_cells(n.stairs[i]):
			out.append({"do": "take", "what": "stair", "index": i})
	for i in n.bridges.size():
		var b: Dictionary = n.bridges[i]
		if b.l == level and cell.x >= b.c and cell.x < b.c + b.w and absf(at.y - level) < 0.4:
			out.append({"do": "take", "what": "bridge", "index": i})
	for b: Dictionary in n.buildings:
		if cell in Layout.room_cells(b):
			out.append({"do": "take", "what": "room", "id": b.id})
		elif cell in Layout.cells_of(b):
			out.append({"do": "take", "what": "building", "id": b.id})
	for i in n.piers.size():
		var p: Dictionary = n.piers[i]
		if p.c == cell.x and at.y >= p.a and at.y < p.b:
			out.append({"do": "take", "what": "pier", "index": i})
	if at.y < 0:
		if n.west > 0 and cell.x < n.first_column() + 4:
			out.append({"do": "take", "what": "street", "side": "west"})
		if n.east > 0 and cell.x > n.last_column() - 4:
			out.append({"do": "take", "what": "street", "side": "east"})
	return out
