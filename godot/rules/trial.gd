class_name Trial
extends RefCounted
## Compact in-game copy of the playable example in tools/check.gd, drawn_city().
## From art/source/weighhouse-parts/layout/growth.json, with the same Workshop C
## substitution for door clearance. The first number is the stage of growth.
## Houses [stage, art, x, level], decks [stage, level, first, end, pier columns].
## Lifts [stage, line, base, top, extend at, new top], stairs [stage, x, level,
## height, direction], bridges [stage, x, width, level]. Only used in trial mode.

const HOUSES := [
	[3, "glasshouse-a", 0, 0],
	[3, "mask-house-c", 8, 0],
	[3, "foundry-b", 19, 0],
	[4, "glasshouse-a", 27, 0],
	[5, "workshop-b", 4, 0],
	[6, "workshop-c", 23, 0],
	[7, "glasshouse-b", 7, 3],
	[8, "workshop-b", 20, 3],
	[9, "glasshouse-c", 2, 2],
	[10, "archive-b", 25, 2],
	[11, "archive-a", 21, 5],
	[12, "mask-house-b", 6, 5],
	[13, "glasshouse-a", 1, 5],
	[14, "workshop-b", 26, 5],
	[15, "glasshouse-b", 26, 7],
	[16, "glasshouse-b", 1, 8],
	[17, "archive-c", 8, 8],
	[18, "glasshouse-c", 20, 8],
	[19, "foundry-c", 25, 9],
	[20, "workshop-c", 4, 10],
	[21, "workshop-a", 20, 10]
]

const DECKS := [
	[7, 3, 7, 11, [7, 9, 10]],
	[8, 3, 20, 24, [20, 23]],
	[9, 2, 1, 6, [1, 4, 5]],
	[10, 2, 25, 30, [25, 26, 29]],
	[11, 5, 20, 25, [20, 23]],
	[12, 5, 6, 11, [7, 10]],
	[13, 5, 1, 5, [1, 4]],
	[14, 5, 26, 30, [26, 29]],
	[15, 7, 26, 30, [26, 29]],
	[16, 8, 1, 5, [1, 4]],
	[17, 8, 7, 12, [7, 10]],
	[18, 8, 20, 25, [20, 23]],
	[19, 9, 25, 30, [26, 29]],
	[20, 10, 4, 8, [4, 7]],
	[21, 10, 20, 24, [20, 23]]
]

const LIFTS := [
	[7, 7, 0, 3, 12, 5],
	[8, 24, 0, 3, 11, 5],
	[15, 26, 5, 7, 19, 9],
	[16, 4, 5, 8, 20, 10]
]

const STAIRS := [
	[9, 6, 2, 1, 1],
	[10, 24, 2, 1, -1],
	[18, 25, 7, 1, -1],
	[21, 24, 9, 1, -1]
]

const BRIDGES := [
	[13, 5, 1, 5],
	[14, 25, 1, 5],
	[17, 5, 2, 8]
]


static func make(count: int) -> City:
	var c := City.found(109)
	c.iron = 6000
	c.food = 6000
	if count <= 3:
		return c
	var n := Layout.new()
	c.built.clear()
	for row: Array in HOUSES:
		if row[0] > count:
			continue
		var art: String = row[1]
		var kind := art.left(-2)
		var b := City.new_building(n.next_id, kind, art.right(1), row[2], row[3])
		b.home = City.LIVED
		n.buildings.append(b)
		c.built[kind] = c.built.get(kind, 0) + 1
		n.next_id += 1
	var below := {}
	for row: Array in DECKS:
		if row[0] <= count:
			for x in range(row[2], row[3]):
				n.floors[Vector2i(x, row[1])] = true
			for x: int in row[4]:
				n.piers.append({"c": x, "a": below.get(x, 0), "b": row[1]})
				below[x] = row[1]
	for row: Array in LIFTS:
		if row[0] <= count:
			n.lifts.append({"g": row[1], "a": row[2], "b": row[5] if count >= row[4] else row[3]})
	for row: Array in STAIRS:
		if row[0] <= count:
			n.stairs.append({"c": row[1], "l": row[2], "h": row[3], "d": row[4]})
	for row: Array in BRIDGES:
		if row[0] <= count:
			n.bridges.append({"c": row[1], "w": row[2], "l": row[3]})
	c.layout = n
	c.danger = (count - 3) * Numbers.all().building_danger
	c._after_change()
	c._mask_houses_begin()
	c.food = 6000
	return c
