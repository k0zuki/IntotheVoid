class_name Plan
extends RefCounted
## One building plan: strokes that can be undone, and one sum at the end (98).
## Nothing is ever added that the player did not draw (92).

var base: Layout          ## the city as it stands
var now: Layout           ## the city as it would be
var game_seed := 0
var built := {}           ## how many of each kind were ever built
var _before: Array[Layout] = []
var _after: Array[Layout] = []


static func open(city: City) -> Plan:
	var p := Plan.new()
	p.base = city.layout
	p.now = city.layout.copy()
	p.game_seed = city.game_seed
	p.built = city.built
	return p


func changed() -> bool:
	return not _before.is_empty()


func undo() -> void:
	if _before:
		_after.append(now)
		now = _before.pop_back()


func can_redo() -> bool:
	return not _after.is_empty()


func redo() -> void:
	if _after:
		_before.append(now)
		now = _after.pop_back()


func steps() -> int:
	return _before.size()


## Tries a stroke. Returns {layout, problem}. The plan itself stays as it is.
func attempt(stroke: Dictionary) -> Dictionary:
	var n := now.copy()
	var p := _apply(n, stroke)
	if not p:
		p = n.problem()
		if p and stroke.do == "take":
			p = Layout.no("Something still rests on this.", p.cells)
	return {"layout": n, "problem": p}


## Draws the stroke if it is allowed. Returns what is wrong, or nothing.
func draw(stroke: Dictionary) -> Dictionary:
	var a := attempt(stroke)
	if not a.problem:
		_after.clear()
		_before.append(now)
		now = a.layout
	return a.problem


func iron() -> int:
	return cost_of(now)


## What the change from the standing city to this layout costs. Can be negative.
func cost_of(n: Layout) -> int:
	var sum := n.parts_iron() - base.parts_iron()
	var already := {}
	var fresh := {}
	for b: Dictionary in n.buildings:
		var m: Dictionary = fresh if is_new(b) else already
		m[b.type] = m.get(b.type, 0) + 1
	for type: String in fresh:
		for i: int in fresh[type]:
			sum += Layout.building_price(type, already.get(type, 0) + i)
	return sum


func is_new(b: Dictionary) -> bool:
	return base.building(b.id).is_empty()


## Would nobody be left? A shell that gets its way in this plan counts.
func ends_the_city() -> bool:
	var way := now.with_way()
	return not now.buildings.any(func(b: Dictionary) -> bool:
		return b.home == City.LIVED or (b.home == City.SHELL and way.has(b.id)))


## Danger that the plan brings when it is confirmed.
func danger() -> int:
	var sum := 0
	for b: Dictionary in now.buildings:
		if is_new(b):
			sum += Numbers.all().building_danger
		if b.room != "" and (is_new(b) or base.building(b.id).room == ""):
			sum += Numbers.all().room.danger
	return sum


## The next building of this kind. Chance has chosen already (91), so cancelling
## and trying again changes nothing.
func next_variant(type: String) -> String:
	var serial: int = built.get(type, 0)
	for b: Dictionary in now.buildings:
		if b.type == type and is_new(b):
			serial += 1
	return City.variant(game_seed, type, serial)


func _apply(n: Layout, s: Dictionary) -> Dictionary:
	match s.do:
		"building":
			n.buildings.append(City.new_building(n.next_id, s.type, next_variant(s.type), s.c, s.l))
			n.next_id += 1
		"move":
			var b := n.building(s.id)
			if b.c == s.c and b.l == s.l:
				return Layout.no("It already stands here.")
			b.c = s.c
			b.l = s.l
		"swap":
			var a := n.building(s.id)
			var b := n.building(s.other)
			if Layout.size_of(a).x != Layout.size_of(b).x:
				return Layout.no("Only two buildings of the same width can change places.", Layout.cells_of(b))
			var at := [a.c, a.l]
			a.c = b.c
			a.l = b.l
			b.c = at[0]
			b.l = at[1]
		"pier":
			n.piers.append({"c": s.c, "a": s.a, "b": s.b})
		"floor":
			var fresh := false
			for c in range(mini(s.from, s.to), maxi(s.from, s.to) + 1):
				var cell := Vector2i(c, s.l)
				if not n.floors.has(cell):
					n.floors[cell] = true
					fresh = true
			if not fresh:
				return Layout.no("There is already floor here.", [Vector2i(s.from, s.l)])
		"bridge":
			n.bridges.append({"c": s.c, "w": s.w, "l": s.l})
		"stair":
			n.stairs.append({"c": s.c, "l": s.l, "h": s.h, "d": s.d})
		"lift":
			n.lifts.append({"g": s.g, "a": s.a, "b": s.b})
		"street":
			if (n.west if s.side == "west" else n.east) >= Numbers.all().street.most:
				return Layout.no("The street reaches no further.")
			if s.side == "west":
				n.west += 1
			else:
				n.east += 1
		"part":
			var b := n.building(s.id)
			b.part = not b.part
		"room":
			var b := n.building(s.id)
			if Numbers.part_of(b.type) == "":
				return Layout.no("Only a Glasshouse or an Archive has something to put into a side room yet.", Layout.cells_of(b))
			if b.room == s.side:
				return Layout.no("There is already a side room here.")
			b.room = s.side
		"take":
			return _take(n, s)
	return {}


## Takes one thing out. Floors are taken out by the slot.
func _take(n: Layout, s: Dictionary) -> Dictionary:
	match s.what:
		"floor":
			for c in range(mini(s.from, s.to), maxi(s.from, s.to) + 1):
				n.floors.erase(Vector2i(c, s.l))
		"street":
			if s.side == "west":
				n.west -= 1
			else:
				n.east -= 1
		"room":
			n.building(s.id).room = ""
		"building":
			n.buildings = n.buildings.filter(func(b: Dictionary) -> bool: return b.id != s.id)
		"pier":
			var p: Dictionary = n.piers[s.index]
			if n.floors.has(Vector2i(p.c, p.b)):   # also when the others would be enough (94)
				return Layout.no("Floor rests on this pier.", [Vector2i(p.c, p.b)])
			n.piers.remove_at(s.index)
		"bridge":
			n.bridges.remove_at(s.index)
		"stair":
			n.stairs.remove_at(s.index)
		"lift":
			n.lifts.remove_at(s.index)
	return {}
