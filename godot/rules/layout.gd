class_name Layout
extends RefCounted
## What stands where, and whether it may. Knows nothing about food, people or pictures.
##
## Columns run through the whole city from left to right: the old western street is
## 0 to 11, the Grand Void and its stair are 12 to 18, the old eastern street is 19 to
## 30. New street goes on at -1 and at 31. Level 0 is the street.
## A cell is Vector2i(column, level). Line g is the left edge of column g.
## The rules are in docs/BASE-RULES.md, sections 2 to 4.

const WEST_LAST := 11
const EAST_FIRST := 19
const EAST_LAST := 30
const GATE := 15
const HEIGHT := 12
## Half of the part of a lift that hides what is behind it, in slots. The drawn guide
## is twice as wide, but one can see through its edges.
const LIFT_HALF := 0.17
const STAIR_HALF := 0.15
## A floor cell on which a building stands or has stood. Masonry grows below it and stays (109).
## It is only to be seen.
const WALLED := 2

var west := 0          ## stretches of new street
var east := 0
var piers: Array = []      ## {c, a, b} in column c from level a up to level b
var floors := {}           ## cell -> true, or WALLED once a building has stood on it
var bridges: Array = []    ## {c, w, l} covers columns c to c + w - 1
var stairs: Array = []     ## {c, l, h, d} begins in column c and climbs h towards d.
                           ## With d = 0 it climbs to and fro above the same slot
var lifts: Array = []      ## {g, a, b} on line g from level a to level b
var buildings: Array = []  ## {id, type, variant, c, l, part, room, ...}
var next_id := 1


func copy() -> Layout:
	return Layout.from_data(data())


func data() -> Dictionary:
	return {
		"west": west, "east": east, "next_id": next_id, "floors": floors.duplicate(),
		"piers": piers.duplicate(true), "bridges": bridges.duplicate(true),
		"stairs": stairs.duplicate(true), "lifts": lifts.duplicate(true),
		"buildings": buildings.duplicate(true),
	}


static func from_data(d: Dictionary) -> Layout:
	var n := Layout.new()
	n.west = d.west
	n.east = d.east
	n.next_id = d.next_id
	n.floors = d.floors.duplicate()
	n.piers = d.piers.duplicate(true)
	n.bridges = d.bridges.duplicate(true)
	n.stairs = d.stairs.duplicate(true)
	n.lifts = d.lifts.duplicate(true)
	n.buildings = d.buildings.duplicate(true)
	return n


## Remembers where buildings stand, so that the masonry stays when they go.
func keep_walls() -> void:
	for cell in under_buildings():
		floors[cell] = WALLED


## The floor cells that carry a building or its side room.
func under_buildings() -> Array[Vector2i]:
	var out: Array[Vector2i] = []
	for b: Dictionary in buildings:
		for cell in cells_of(b) + room_cells(b):
			if cell.y == b.l and floors.has(cell):
				out.append(cell)
	return out


# --- Reading the grid ---

func first_column() -> int:
	return -west * Numbers.all().street.slots


func last_column() -> int:
	return EAST_LAST + east * Numbers.all().street.slots


## Can something be built in this column at all?
func in_wing(c: int) -> bool:
	return (c >= first_column() and c <= WEST_LAST) or (c >= EAST_FIRST and c <= last_column())


## Street or floor that can carry something.
func ground(c: int, l: int) -> bool:
	return in_wing(c) if l == 0 else floors.has(Vector2i(c, l))


## Where people can walk. The street also runs past the gate.
func walk(c: int, l: int) -> bool:
	return ground(c, l) or (l == 0 and c > WEST_LAST and c < EAST_FIRST)


func building(id: int) -> Dictionary:
	for b: Dictionary in buildings:
		if b.id == id:
			return b
	return {}


static func size_of(b: Dictionary) -> Vector2i:
	var n := Numbers.building(b.type)
	return Vector2i(n.w, n.h)


static func cells_of(b: Dictionary) -> Array[Vector2i]:
	var s := size_of(b)
	return block(b.c, b.l, s.x, s.y)


static func room_cells(b: Dictionary) -> Array[Vector2i]:
	if b.room == "":
		return []
	var r: Dictionary = Numbers.all().room
	return block(room_column(b), b.l, r.w, r.h)


static func room_column(b: Dictionary) -> int:
	return b.c - int(Numbers.all().room.w) if b.room == "left" else b.c + size_of(b).x


static func stair_cells(s: Dictionary) -> Array[Vector2i]:
	var out: Array[Vector2i] = []
	for i: int in s.h:
		out.append(Vector2i(s.c + i * s.d, s.l + i))
	return out


static func block(c: int, l: int, w: int, h: int) -> Array[Vector2i]:
	var out: Array[Vector2i] = []
	for y in h:
		for x in w:
			out.append(Vector2i(c + x, l + y))
	return out


## The building that fills a slot, with its side room.
func building_at(cell: Vector2i) -> Dictionary:
	for b: Dictionary in buildings:
		if cell in cells_of(b) or cell in room_cells(b):
			return b
	return {}


## The building 4 wide that stands directly beside this one, on the same level.
func neighbour(b: Dictionary, side: String) -> Dictionary:
	var c: int = b.c - 1 if side == "left" else b.c + size_of(b).x
	for o: Dictionary in buildings:
		if o.l == b.l and size_of(o).x == 4 and c >= o.c and c < o.c + 4:
			return o
	return {}


# --- May it stand like this? ---

static func no(why: String, cells: Array = []) -> Dictionary:
	return {"why": why, "cells": cells}


## Empty if everything is right. Otherwise the first thing that is wrong, in
## words, with the slots that are to blame.
func problem() -> Dictionary:
	var n := Numbers.all()
	var used := {}
	for b: Dictionary in buildings:
		var p := _claim(used, cells_of(b) + room_cells(b))
		if p:
			return p
	for b: Dictionary in buildings:
		var bare: Array = []
		for cell in cells_of(b) + room_cells(b):
			if cell.y == b.l and not ground(cell.x, cell.y):
				bare.append(cell)
		if bare:
			return no("It needs street or floor under every slot.", bare)
	var inside := _inside()
	for cell: Vector2i in floors:
		if not in_wing(cell.x) or cell.y < 1 or cell.y >= HEIGHT:
			return no("There can be no floor here.", [cell])
		if inside.has(cell):
			return no("A floor cannot run through a building.", [cell])
	var heads := {}
	for p: Dictionary in piers:
		heads[Vector2i(p.c, p.b)] = true
	var wrong := _piers_problem(heads)
	if wrong:
		return wrong
	wrong = _floors_problem(heads)
	if wrong:
		return wrong
	var bridged := {}
	for b: Dictionary in bridges:
		var cells := block(b.c, b.l, b.w, 1)
		if b.w < 1 or b.w > n.bridge.wide:
			return no("A bridge is at most %d slots wide." % n.bridge.wide, cells)
		if b.l < 1 or not ground(b.c - 1, b.l) or not ground(b.c + b.w, b.l):
			return no("A bridge needs floor at both ends, on the same level.", cells)
		for cell in cells:
			if floors.has(cell) or bridged.has(cell):
				return no("There is already a way here.", [cell])
			if inside.has(cell):
				return no("A bridge cannot run through a building.", [cell])
			bridged[cell] = true
	var steps := {}
	for s: Dictionary in stairs:
		if s.h < 1 or s.h > n.stair.high:
			return no("A stair climbs at most %d levels." % n.stair.high, stair_cells(s))
		for cell in stair_cells(s):
			if not in_wing(cell.x):
				return no("The Grand Void and its stair stay free." if cell.x > WEST_LAST and cell.x < EAST_FIRST
					else "The street ends here. New street makes room.", [cell])
			if steps.has(cell):
				return no("There is already a stair here.", [cell])
			steps[cell] = true
		if not ground(s.c, s.l) and not ground(s.c - s.d, s.l):
			return no("The foot of the stair needs street or floor.", [Vector2i(s.c, s.l)])
		if not ground(s.c + s.h * s.d, s.l + s.h):
			return no("The top of the stair needs floor to step onto.", [Vector2i(s.c + s.h * s.d, s.l + s.h)])
		for b: Dictionary in buildings:
			for cell in stair_cells(s):
				var covered := _stair_covers(s, cell, b)
				if covered != "":
					return no("A stair must not cover %s of the %s." % [covered, Numbers.building(b.type).name], [cell])
	return _lifts_problem()


func _claim(used: Dictionary, cells: Array) -> Dictionary:
	for cell: Vector2i in cells:
		if cell.x > WEST_LAST and cell.x < EAST_FIRST:
			return no("The Grand Void and its stair stay free.", [cell])
		if not in_wing(cell.x):
			return no("The street ends here. New street makes room.", [cell])
		if cell.y >= HEIGHT:
			return no("Nothing may rise above the Grand Void.", [cell])
		if used.has(cell):
			return no("Something already stands here.", [cell])
		used[cell] = true
	return {}


## Levels that lie inside a building.
func _inside() -> Dictionary:
	var out := {}
	for b: Dictionary in buildings:
		for cell in cells_of(b) + room_cells(b):
			if cell.y > b.l:
				out[cell] = true
	return out


func _piers_problem(heads: Dictionary) -> Dictionary:
	var n: Dictionary = Numbers.all().pier
	var filled := {}
	for p: Dictionary in piers:
		var shaft := block(p.c, p.a, 1, maxi(p.b - p.a, 1))
		if p.b <= p.a or p.b - p.a > n.high:
			return no("A pier is 1 to %d high." % n.high, shaft)
		if p.b >= HEIGHT:
			return no("Nothing may rise above the Grand Void.", shaft)
		if not in_wing(p.c):
			return no("A pier stands on the street or on a floor.", shaft)
		for cell in shaft:
			if filled.has(cell):
				return no("There is already a pier here.", [cell])
			filled[cell] = true
			if cell.y > p.a and floors.has(cell):
				return no("A pier ends at the first floor it meets.", [cell])
		if p.a > 0 and not floors.has(Vector2i(p.c, p.a)):
			return no("A pier stands on the street or on a floor.", shaft)
		if p.a > 0 and not heads.has(Vector2i(p.c, p.a)):
			return no("An upper pier must stand exactly above a lower one.", [Vector2i(p.c, p.a)])
	return {}


func _floors_problem(heads: Dictionary) -> Dictionary:
	var n: Dictionary = Numbers.all().pier
	for start: Vector2i in floors:
		if floors.has(start + Vector2i.LEFT):
			continue
		var run: Array[Vector2i] = []
		var carried: Array[int] = []
		var at := start
		while floors.has(at):
			run.append(at)
			if heads.has(at):
				carried.append(at.x)
			at += Vector2i.RIGHT
		if carried.size() < 2:
			var bare := run.filter(func(c: Vector2i) -> bool: return not heads.has(c))
			return no("A floor rests on at least two piers. %s" % (
				"One is missing." if carried.size() == 1 else "Raise them first."), bare)
		var loose := run.filter(func(c: Vector2i) -> bool:
			return c.x < carried[0] - n.beyond or c.x > carried[-1] + n.beyond)
		if loose:
			return no("A floor reaches only %d slot beyond its last pier." % n.beyond, loose)
		for i in range(1, carried.size()):
			if carried[i] - carried[i - 1] > n.apart:
				return no("These two piers are %d slots apart, a floor spans %d. Put one more pier between them." % [carried[i] - carried[i - 1], n.apart],
					block(carried[i - 1] + 1, start.y, carried[i] - carried[i - 1] - 1, 1))
	return {}


func _lifts_problem() -> Dictionary:
	var n: Dictionary = Numbers.all().lift
	for i in lifts.size():
		var f: Dictionary = lifts[i]
		var cells := block(f.g, f.a, 1, maxi(f.b - f.a, 1))
		if f.b <= f.a or f.b - f.a > n.high:
			return no("A lift climbs 1 to %d levels." % n.high, cells)
		for l: int in [f.a, f.b]:
			if not ground(f.g - 1, l) and not ground(f.g, l):
				return no("A lift runs from one floor to another.", [Vector2i(f.g, l)])
		for j in i:
			var o: Dictionary = lifts[j]
			if o.g == f.g and o.a < f.b and f.a < o.b:
				return no("There is already a lift on this line.", cells)
		for b: Dictionary in buildings:
			var covered := _lift_covers(f, b)
			if covered != "":
				return no("A lift must not cover %s of the %s." % [covered, Numbers.building(b.type).name],
					block(f.g, maxi(f.a, b.l), 1, 1))
	return {}


func _lift_covers(f: Dictionary, b: Dictionary) -> String:
	var shaft := Rect2(f.g - LIFT_HALF, f.a, LIFT_HALF * 2, f.b - f.a)
	var boxes: Array = Numbers.fronts()[b.type + "-" + b.variant]
	for i in 2:
		var r: Array = boxes[i]
		if shaft.intersects(Rect2(b.c + r[0], b.l + r[1], r[2], r[3])):
			return ["the door", "the moving part"][i]
	return ""


## Stairs run in front like the lifts, so the same holds for them. Measured along
## the middle of the flight.
func _stair_covers(s: Dictionary, cell: Vector2i, b: Dictionary) -> String:
	if cell.y < b.l:   # it ends below this building
		return ""
	var boxes: Array = Numbers.fronts()[b.type + "-" + b.variant]
	var rises := flight_rises(s, cell.y - s.l)
	for i in 2:
		var r: Array = boxes[i]
		var box := Rect2(b.c + r[0], b.l + r[1], r[2], r[3]).grow(STAIR_HALF)
		for k in 11:
			if box.has_point(Vector2(cell.x + (k if rises else 10 - k) / 10.0, cell.y + k / 10.0)):
				return ["the door", "the moving part"][i]
	return ""


## Does this flight climb towards the right? A straight stair turns on every level.
static func flight_rises(s: Dictionary, i: int) -> bool:
	return s.d > 0 or (s.d == 0 and i % 2 == 0)


## All levels at which a lift stops.
func levels_touched(f: Dictionary) -> Array[int]:
	var out: Array[int] = []
	for l in range(f.a, f.b + 1):
		if walk(f.g - 1, l) or walk(f.g, l):
			out.append(l)
	return out


# --- The ways ---

## Every cell one can reach on foot from the main stair.
func reached() -> Dictionary:
	var links := {}
	for b: Dictionary in bridges:
		_link(links, Vector2i(b.c - 1, b.l), Vector2i(b.c + b.w, b.l))
	for s: Dictionary in stairs:
		var top := Vector2i(s.c + s.h * s.d, s.l + s.h)
		for foot: Vector2i in [Vector2i(s.c, s.l), Vector2i(s.c - s.d, s.l)]:
			if ground(foot.x, foot.y):
				_link(links, foot, top)
	for f: Dictionary in lifts:
		var before := Vector2i.MAX
		for l in levels_touched(f):
			for c: int in [f.g - 1, f.g]:
				if walk(c, l):
					var here := Vector2i(c, l)
					if before != Vector2i.MAX:
						_link(links, before, here)
					before = here
	var seen := {Vector2i(GATE, 0): true}
	var open: Array[Vector2i] = [Vector2i(GATE, 0)]
	while open:
		var at: Vector2i = open.pop_back()
		var next: Array = links.get(at, []).duplicate()
		for side: Vector2i in [Vector2i.LEFT, Vector2i.RIGHT]:
			if walk(at.x + side.x, at.y):
				next.append(at + side)
		for cell: Vector2i in next:
			if not seen.has(cell):
				seen[cell] = true
				open.append(cell)
	return seen


func _link(links: Dictionary, a: Vector2i, b: Vector2i) -> void:
	links.get_or_add(a, []).append(b)
	links.get_or_add(b, []).append(a)


## The ids of all buildings with a way to the main stair.
func with_way() -> Dictionary:
	var seen := reached()
	var out := {}
	for b: Dictionary in buildings:
		if seen.has(Vector2i(b.c, b.l)):
			out[b.id] = true
	return out


# --- What it cost ---

## Iron that lies in parts and comes back when they are taken out.
func parts_iron() -> int:
	var n := Numbers.all()
	var sum: int = piers.size() * n.pier.iron + floors.size() * n.floor.iron \
		+ bridges.size() * n.bridge.iron + lifts.size() * n.lift.iron
	for s: Dictionary in stairs:
		sum += s.get("iron", n.stair.iron * s.h)   # for each level. In the first version 3 in all
	for side: int in [west, east]:
		for i in side:
			sum += street_price(i)
	for b: Dictionary in buildings:
		if b.part:
			sum += n.parts[Numbers.part_of(b.type)].iron
		if b.room != "":
			sum += n.room.iron
	return sum


static func street_price(already: int) -> int:
	var n: Dictionary = Numbers.all().street
	return n.iron + n.dearer * already


## What a further building of this kind costs, if so many already stand.
static func building_price(type: String, already: int) -> int:
	var n := Numbers.building(type)
	return n.iron + n.get("dearer", 0) * already


func count(type: String) -> int:
	var sum := 0
	for b: Dictionary in buildings:
		if b.type == type:
			sum += 1
	return sum
