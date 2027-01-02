extends SceneTree
## Runs the rules without any picture and says what does not hold.
##   godot --headless --path godot --script res://tools/check.gd

var bad := 0


func _init() -> void:
	drawn_city()
	rules_of_the_grid()
	twelve_shifts()
	crews_and_people()
	print("FAILED: %d" % bad if bad else "All checks passed.")
	quit(1 if bad else 0)


func ok(what: String, right: bool, more: Variant = "") -> void:
	if not right:
		bad += 1
	print("%s  %s %s" % ["ok  " if right else "BAD ", what, more if not right else ""])


## ChatGPT's drawn city from 3 to 21 buildings must pass the same rules.
func drawn_city() -> void:
	var path := ProjectSettings.globalize_path("res://").path_join("../art/source/weighhouse-parts/layout/growth.json")
	var g: Dictionary = Numbers.whole(JSON.parse_string(FileAccess.get_file_as_string(path)))
	for count in range(3, 22):
		var n := Layout.new()
		for wing: Dictionary in g.wings:
			var o := 0 if wing.side == "west" else Layout.EAST_FIRST
			for d: Dictionary in wing.decks:
				if d.fromCount <= count:
					for c in range(d.left, d.right):
						n.floors[Vector2i(c + o, d.level)] = true
			for d: Dictionary in wing.decks:
				if d.fromCount <= count:
					for c: int in d.piers:
						# Down to the next floor that has a pier of its own in this column.
						var from := 0
						for e: Dictionary in wing.decks:
							if e.fromCount <= count and e.level < d.level and c in e.piers:
								from = maxi(from, e.level)
						while d.level - from > 3:   # the drawn piers can be longer than three
							from = d.level - 3
						n.piers.append({"c": c + o, "a": from, "b": d.level})
			for b: Dictionary in wing.buildings:
				if b.fromCount <= count:
					var v: String = b.art
					if v == "workshop-a" and b.level == 0:
						v = "workshop-c"   # known: the drawn lift runs across the jaws of A (T-006)
					n.buildings.append(City.new_building(n.next_id, v.left(-2), v.right(1), b.x + o, b.level))
					n.next_id += 1
			for b: Dictionary in wing.bridges:
				if b.fromCount <= count:
					n.bridges.append({"c": b.left + o, "w": b.right - b.left, "l": b.level})
			for s: Dictionary in wing.stairs:
				if s.fromCount <= count:
					var d := signi(s.to[0] - s.from[0])
					n.stairs.append({"c": s.from[0] + o + (0 if d > 0 else -1), "l": s.from[1], "h": s.to[1] - s.from[1], "d": d})
			for f: Dictionary in wing.lifts:
				if f.fromCount <= count:
					n.lifts.append({"g": f.line + o, "a": f.base, "b": f.top if f.extendAt <= count else f.initialTop})
		var p := n.problem()
		ok("drawn city with %d" % count, p.is_empty() and n.with_way().size() == n.buildings.size(),
			"%s, %d of %d have a way" % [p, n.with_way().size(), n.buildings.size()])


func rules_of_the_grid() -> void:
	var city := City.found(7)
	city.iron = 10000
	var p := Plan.open(city)
	ok("no floor without piers", not p.draw({"do": "floor", "from": 23, "to": 26, "l": 3}).is_empty())
	ok("pier", p.draw({"do": "pier", "c": 23, "a": 0, "b": 3}).is_empty())
	ok("one pier is not enough", not p.draw({"do": "floor", "from": 23, "to": 26, "l": 3}).is_empty())
	p.draw({"do": "pier", "c": 27, "a": 0, "b": 3})
	ok("floor of six on piers 4 apart", p.draw({"do": "floor", "from": 22, "to": 27, "l": 3}).is_empty())
	ok("no floor 2 beyond the pier", not p.draw({"do": "floor", "from": 28, "to": 29, "l": 3}).is_empty())
	ok("costs 2 + 2 + 12", p.iron() == 16, p.iron())
	ok("pier cannot go", not p.draw({"do": "take", "what": "pier", "index": 0}).is_empty())
	ok("archive above", p.draw({"do": "building", "type": "archive", "c": 23, "l": 3}).is_empty())
	ok("it has no way", p.now.with_way().size() == 3)
	ok("lift needs floors", not p.draw({"do": "lift", "g": 23, "a": 0, "b": 4}).is_empty())
	ok("lift", p.draw({"do": "lift", "g": 28, "a": 0, "b": 3}).is_empty(), p.attempt({"do": "lift", "g": 28, "a": 0, "b": 3}).problem)
	ok("now it has one", p.now.with_way().size() == 4)
	ok("nothing in the gate", not p.attempt({"do": "building", "type": "workshop", "c": 10, "l": 0}).problem.is_empty())
	ok("new street 8, then 12", p.draw({"do": "street", "side": "east"}).is_empty() and p.draw({"do": "street", "side": "east"}).is_empty())
	ok("sum", p.iron() == 16 + 30 + 12 + 20, p.iron())
	ok("danger 2", p.danger() == 2)
	p.undo()
	ok("undo", p.iron() == 16 + 30 + 12 + 8, p.iron())
	ok("foundry 40, then 50", p.draw({"do": "building", "type": "foundry", "c": 31, "l": 0}).is_empty() and p.iron() == 106, p.iron())
	ok("confirm", city.confirm(p) and city.iron == 10000 - 1060 and city.danger == 4)
	ok("five crews", city.crews() == 5, city.crews())
	p = Plan.open(city)
	ok("take the lift out", p.draw({"do": "take", "what": "lift", "index": 0}).is_empty() and p.iron() == -12, p.iron())
	city.confirm(p)
	ok("cut off: four crews, five mouths", city.crews() == 4 and city.mouths() == 5)
	p = Plan.open(city)
	ok("move is free", p.draw({"do": "move", "id": 3, "c": 24, "l": 0}).is_empty() and p.iron() == 0, p.attempt({"do": "move", "id": 3, "c": 24, "l": 0}).problem)
	ok("no swap of different widths is asked here", p.draw({"do": "swap", "id": 1, "other": 2}).is_empty())
	var v := p.next_variant("workshop")
	ok("the variant waits", v == Plan.open(city).next_variant("workshop"))


func twelve_shifts() -> void:
	var c := City.found(3)
	var line: Array = []
	for i in 4:
		c.end_shift()
		line.append([c.stock("food"), c.stock("iron")])
	ok("food and iron as on paper", line == [[50, 20], [70, 40], [90, 60], [110, 80]], line)
	c.danger = 30
	ok("30 Danger: 14 iron", c.forecast().iron == 140)
	c.set_job(c.layout.building(1), "grow", false)
	for i in 4:
		c.end_shift()
	ok("still fed from the store", c.mouths() == 3 and c.stock("food") == 0 or c.mouths() < 3, [c.mouths(), c.food])
	for i in 6:
		c.end_shift()
	ok("hunger ends the city", c.fallen and c.mouths() == 0)
	var d := City.from_data(bytes_to_var(var_to_bytes(c.data())))
	ok("saved and loaded", d.data().hash() == c.data().hash())


func crews_and_people() -> void:
	var c := City.found(11)
	var mask := c.layout.building(2)
	ok("three people, three masks", c.people.size() == 3 and c.people[0].mask != c.people[1].mask)
	ok("no crew is free", c.set_job(mask, "new", true) != "")
	c.set_job(c.layout.building(3), "smelt", false)
	ok("somebody new begins", c.set_job(mask, "new", true) == "" and c.stock("food") == 10, c.stock("food"))
	c.set_job(mask, "new", false)
	ok("taken back, food is back", c.stock("food") == 30)
	c.set_job(mask, "new", true)
	for i in 3:
		c.end_shift()
	ok("fourth after three shifts", c.people.size() == 4 and not "new" in mask.jobs)
	c.set_job(mask, "new", true)
	for i in 3:
		c.end_shift()
	ok("the fifth waits for a decision", c.people.size() == 4 and not c.newcomer.is_empty())
	var s := c.shift
	c.end_shift()
	ok("no shift before the decision", c.shift == s)
	var who: String = c.newcomer.name
	c.decide(1)
	ok("exchanged", c.people[1].name == who and c.newcomer.is_empty())
	# A Hinge House between two buildings with their parts inside.
	c.iron = 10000
	var p := Plan.open(c)
	p.draw({"do": "part", "id": 1})
	p.draw({"do": "move", "id": 2, "c": 24, "l": 0})
	p.draw({"do": "building", "type": "hinge-house", "c": 4, "l": 0})
	p.draw({"do": "building", "type": "archive", "c": 6, "l": 0})
	p.draw({"do": "part", "id": 5})
	ok("hinge plan", c.confirm(p), p.now.problem())
	c.end_shift()
	var glass := c.layout.building(1)
	ok("the Glasshouse does two jobs", c.does_two(glass) and not c.does_two(c.layout.building(5)))
	for b: Dictionary in c.layout.buildings:
		for j: String in b.jobs.duplicate():
			c.set_job(b, j, false)
	ok("large and small bed", c.set_job(glass, "grow", true) == "" and c.set_job(glass, "bed", true) == "" and glass.jobs.size() == 2)
	ok("turning stops the second", c.set_job(c.layout.building(4), "turn", true) == "" and glass.jobs.size() == 1)
	c.end_shift()
	ok("now it faces the Archive", c.does_two(c.layout.building(5)) and not c.does_two(glass))
	# Chance: many people, all different enough, every value possible.
	var seen := {}
	var q := City.found(99)
	for i in 400:
		var w := Akhu.draw(q.people, q)
		for k: String in ["tool", "body", "height", "mask", "outfit", "dye"]:
			seen[k + str(w[k])] = true
		q.people[i % 3] = w
	ok("every look and specialty comes up", seen.size() == 6 + 6 + 5 + 13 + 6 + 8, seen.size())
