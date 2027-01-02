extends SceneTree
## Runs the rules without any picture and says what does not hold.
##   godot --headless --path godot --script res://tools/check.gd

var bad := 0


func _init() -> void:
	drawn_city()
	rules_of_the_grid()
	twelve_shifts()
	work_and_people()
	review_of_the_base()
	stairs_and_piers()
	second_review()
	masonry()
	third_review()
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
	ok("all five work, and nobody had to say so", city.works(city.layout.building(1)) == ["grow"] and city.works(city.layout.building(5)) == ["smelt"] and city.mouths() == 5)
	p = Plan.open(city)
	ok("take the lift out", p.draw({"do": "take", "what": "lift", "index": 0}).is_empty() and p.iron() == -12, p.iron())
	city.confirm(p)
	ok("cut off: no work, but five mouths", city.works(city.layout.building(4)).is_empty() and city.mouths() == 5)
	p = Plan.open(city)
	ok("move is free", p.draw({"do": "move", "id": 3, "c": 24, "l": 0}).is_empty() and p.iron() == 0, p.attempt({"do": "move", "id": 3, "c": 24, "l": 0}).problem)
	ok("no swap of different widths is asked here", p.draw({"do": "swap", "id": 1, "other": 2}).is_empty())
	var v := p.next_variant("workshop")
	ok("the variant waits", v == Plan.open(city).next_variant("workshop"))


func twelve_shifts() -> void:
	var c := City.found(3)
	c.set_job(c.layout.building(2), "new", false)
	var line: Array = []
	for i in 4:
		c.end_shift()
		line.append([c.stock("food"), c.stock("iron")])
	ok("food and iron as on paper", line == [[50, 12], [70, 24], [90, 36], [110, 48]], line)
	c.danger = 30
	ok("30 Danger: 8.4 iron", c.forecast().iron == 84)
	var away := Plan.open(c)   # without the Glasshouse
	away.draw({"do": "take", "what": "building", "id": 1})
	c.confirm(away)
	c.food = 800
	for i in 4:
		c.end_shift()
	ok("still fed from the store", c.mouths() == 2 and c.stock("food") == 0, [c.mouths(), c.food])
	for i in 6:
		c.end_shift()
	ok("hunger ends the city", c.fallen and c.mouths() == 0)
	var d := City.from_data(bytes_to_var(var_to_bytes(c.data())))
	ok("saved and loaded", d.data().hash() == c.data().hash())


func work_and_people() -> void:
	var c := City.found(11)
	var mask := c.layout.building(2)
	ok("three people, three masks", c.people.size() == 3 and c.people[0].mask != c.people[1].mask)
	ok("somebody new begins by itself", c.stock("food") == 10 and c.coming() == [3], c.stock("food"))
	c.set_job(mask, "new", false)
	ok("taken back, food is back", c.stock("food") == 30)
	ok("told to rest, it rests", City.from_data(c.data()).end_shift().food == 500 and c.coming().is_empty())
	c.set_job(mask, "new", true)
	for i in 3:
		c.end_shift()
	ok("fourth after three shifts, and then it rests", c.people.size() == 4 and mask.jobs.is_empty())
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
	ok("large and small bed", c.works(glass) == ["grow", "bed"] and c.works(c.layout.building(5)) == ["read"])
	ok("turning stops the second", c.set_job(c.layout.building(4), "turn", true) == "" and c.works(glass) == ["grow"])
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


## One check for each finding of the review J-022.
func review_of_the_base() -> void:
	# 1. Two Mask Houses finish in the same shift.
	var c := City.found(21)
	c.iron = 10000
	c.food = 10000
	var p := Plan.open(c)
	p.draw({"do": "building", "type": "mask-house", "c": 4, "l": 0})
	p.draw({"do": "building", "type": "workshop", "c": 23, "l": 0})
	c.confirm(p)
	c.people.append(Akhu.draw(c.people, c))
	c.set_job(c.layout.building(2), "new", false)
	c.set_job(c.layout.building(2), "new", true)
	c.set_job(c.layout.building(4), "new", true)
	for i in 3:
		c.end_shift()
	var first: Dictionary = c.newcomer
	ok("1 two are ready", not first.is_empty())
	c = City.from_data(c.data())
	c.decide(0)
	c = City.from_data(c.data())
	var second: Dictionary = c.newcomer
	ok("1 the second is offered too, with a mask of its own", not second.is_empty() and second.mask != first.mask)
	var s := c.shift
	c.end_shift()
	ok("1 no shift in between", c.shift == s and not second.is_empty())
	c.decide(-1)
	ok("1 then it goes on", c.newcomer.is_empty() and c.end_shift().shift == s)
	var old := City.found(3).data()
	old.erase("waiting")
	old.version = 1
	old.newcomer = first
	ok("1 a game saved by the first version still opens", City.from_data(old).newcomer.get("name", "") == first.name)
	# 2. Nobody lives here any more after a plan.
	c = City.found(5)
	c.iron = 10000
	p = Plan.open(c)
	for id in [1, 2, 3]:
		p.draw({"do": "take", "what": "building", "id": id})
	ok("2 the plan alone decides nothing", not c.fallen)
	c.confirm(p)
	ok("2 the city falls", c.fallen)
	# 3. The faced neighbour changes places with another one.
	c = City.found(11)
	c.iron = 20000
	p = Plan.open(c)
	p.draw({"do": "part", "id": 1})
	p.draw({"do": "move", "id": 2, "c": 24, "l": 0})
	p.draw({"do": "building", "type": "hinge-house", "c": 4, "l": 0})
	p.draw({"do": "building", "type": "archive", "c": 6, "l": 0})
	p.draw({"do": "part", "id": 5})
	p.draw({"do": "street", "side": "west"})
	p.draw({"do": "building", "type": "glasshouse", "c": -4, "l": 0})
	p.draw({"do": "part", "id": 6})
	c.confirm(p)
	ok("3 the left one may do two", c.does_two(c.layout.building(1)) and c.layout.building(6).part, p.now.problem())
	p = Plan.open(c)
	p.draw({"do": "swap", "id": 1, "other": 6})
	c.confirm(p)
	ok("3 after the swap nobody borrows the floor", not c.does_two(c.layout.building(1)) and not c.does_two(c.layout.building(6)) and c.layout.building(4).faces == -1)
	# 4. The Mask House goes in the same shift in which somebody new was begun.
	c = City.found(8)
	c.set_job(c.layout.building(2), "new", true)
	p = Plan.open(c)
	p.draw({"do": "take", "what": "building", "id": 2})
	ok("4 only a confirmed plan pays back", c.stock("food") == 10)
	c.confirm(p)
	ok("4 the food comes back once", c.stock("food") == 30, c.stock("food"))
	# 5. Saved games on the disk.
	var place := 9
	ok("5 saved", Saves.write(place, c.data()) and Saves.read(place).state == "good")
	ok("5 the same city comes back", City.from_data(Saves.read(place).data).data().hash() == c.data().hash())
	var f := FileAccess.open(Saves.path(place) + ".new", FileAccess.WRITE)
	f.store_string("half")
	f.close()
	ok("5 a broken second file does no harm", Saves.read(place).state == "good")
	f = FileAccess.open(Saves.path(place), FileAccess.WRITE)
	f.store_var({"version": 1})
	f.close()
	ok("5 a game with pieces missing is called unreadable", Saves.read(place).state == "bad")
	DirAccess.remove_absolute(Saves.path(place))
	ok("5 an interrupted exchange finds the old game", Saves.write(place, c.data())
		and DirAccess.rename_absolute(Saves.path(place), Saves.path(place) + ".old") == OK and Saves.read(place).state == "good")
	for end: String in ["", ".new", ".old"]:
		DirAccess.remove_absolute(Saves.path(place) + end)
	ok("5 an empty place", Saves.read(place).state == "none")
	ok("5 a place that cannot be written says so", not Saves.write(place, c.data(), "user://no such folder/x"))
	# 6. Pointing at a floor with something on it.
	c = City.found(7)
	c.iron = 10000
	p = Plan.open(c)
	for x in [23, 25, 27]:
		p.draw({"do": "pier", "c": x, "a": 0, "b": 3})
	p.draw({"do": "floor", "from": 23, "to": 27, "l": 3})
	p.draw({"do": "building", "type": "archive", "c": 23, "l": 3})
	var h := Hand.new()
	h.take_up("take")
	var a := h.aim(Vector2(24.5, 3.1), p)
	ok("6 the floor stays the target and is refused", a.stroke.what == "floor" and not a.problem.is_empty(), a)
	h.turn = 1
	ok("6 R goes on to the building", h.aim(Vector2(24.5, 3.1), p).stroke.what == "building")
	h.take_up("building", "workshop")
	a = h.aim(Vector2(25.2, 4.4), p)
	ok("6 a blocked place shows what is in the way", a.stroke.c == 23 and not a.problem.is_empty(), a)
	# 7. The middle pier of three carries too.
	p.undo()
	a = p.attempt({"do": "take", "what": "pier", "index": 1})
	ok("7 a pier under a floor stays", not a.problem.is_empty())
	p.draw({"do": "take", "what": "floor", "from": 23, "to": 27, "l": 3})
	ok("7 without the floor it can go", p.draw({"do": "take", "what": "pier", "index": 1}).is_empty())
	# 8. What is promised is what can be spent.
	c = City.found(3)
	c.iron = 96
	c.danger = 2
	var r := c.forecast()
	ok("8 the promise is the whole iron that can be spent", r.iron == 117 and r.iron_change == 12 and r.food_change == c.forecast().food_change, r)
	var had := [c.stock("food"), c.stock("iron")]
	r = c.end_shift()
	ok("8 and it arrives", c.stock("iron") - had[1] == r.iron_change and c.stock("food") - had[0] == r.food_change)


## Stairs in front of the buildings, and piers that stand too far apart (106).
func stairs_and_piers() -> void:
	var c := City.found(7)
	c.iron = 10000
	var p := Plan.open(c)
	for x in [23, 27]:
		p.draw({"do": "pier", "c": x, "a": 0, "b": 3})
	p.draw({"do": "floor", "from": 22, "to": 28, "l": 3})
	p.draw({"do": "building", "type": "foundry", "c": 23, "l": 0})
	p.draw({"do": "building", "type": "workshop", "c": 24, "l": 3})
	ok("no way yet", p.now.with_way().size() == 4)
	var f := p.now.building(4)
	ok("a stair does not hide the door", not p.attempt({"do": "stair", "c": 25, "l": 0, "h": 3, "d": 0}).problem.is_empty())
	ok("a straight stair down the front of the %s" % f.variant, p.draw({"do": "stair", "c": 26 if f.variant == "b" else 23, "l": 0, "h": 3, "d": 0}).is_empty())
	ok("now it has a way", p.now.with_way().size() == 5)
	ok("two stairs do not cross", not p.attempt({"do": "stair", "c": 26 if f.variant == "b" else 23, "l": 0, "h": 3, "d": 1}).problem.is_empty())
	p.undo()
	p.draw({"do": "take", "what": "building", "id": 4})   # its door would be in the way
	ok("a slanting one reaches the upper house", p.draw({"do": "stair", "c": 26, "l": 0, "h": 3, "d": -1}).is_empty() and p.now.with_way().has(5))
	var h := Hand.new()
	h.take_up("stair", "straight")
	ok("the hand offers straight ones", h.aim(Vector2(28.5, 1.2), p).stroke.d == 0)
	c = City.found(7)
	c.iron = 10000
	p = Plan.open(c)
	for x in [23, 29]:
		p.draw({"do": "pier", "c": x, "a": 0, "b": 2})
	var a := p.attempt({"do": "floor", "from": 23, "to": 29, "l": 2})
	ok("too wide: it says how wide", "6 slots apart" in a.problem.why, a.problem)
	p.draw({"do": "pier", "c": 26, "a": 0, "b": 2})
	ok("one more between them helps", p.draw({"do": "floor", "from": 23, "to": 29, "l": 2}).is_empty())
	c.purpose = 4
	ok("little purpose: the last one stands still", c.works(c.layout.building(3)).is_empty() and c.works(c.layout.building(1)) == ["grow"])
	p = Plan.open(City.found(7))
	p.now.stairs.append({"c": 1, "l": 0, "h": 3, "d": 0})
	ok("a stair costs 3 for each level", p.iron() == 9)
	c = City.found(7)
	c.iron = 400
	p = Plan.open(c)
	p.draw({"do": "building", "type": "foundry", "c": 23, "l": 0})
	var r := c.forecast(p)
	c.confirm(p)
	ok("the plan shows the next shift as it comes", r.hash() == c.forecast().hash() and r.food_change == 9, r)
	c = City.found(7)
	c.iron = 400
	p = Plan.open(c)
	p.draw({"do": "building", "type": "glasshouse", "c": 23, "l": 0})
	c.confirm(p)
	ok("hunger takes the fields last", c._last_lived().type == "foundry")


## One check for each finding of the review J-023 that the rules can answer.
func second_review() -> void:
	# 1. Saving again after an interruption. Wherever the good copy lies, it survives a failed save.
	var file := "user://review"
	var c := City.found(8)
	var d := c.data()
	for where: String in [".new", ".old", ""]:
		for broken: bool in [false, true]:
			_clear(file)
			Saves.write(0, d, file)
			if where:
				DirAccess.rename_absolute(file, file + where)
				if broken:
					_scribble(file)
			DirAccess.make_dir_absolute(file + ".new/") if where != ".new" else 0   # nothing can be written here
			var wrote := Saves.write(0, c.data(), file)
			var r := Saves._read(file)
			ok("1 good copy in '%s', first one %s" % [where, "broken" if broken else "gone"], r.state == "good" and r.data.hash() == d.hash() and wrote == (where == ".new"), [wrote, r.state])
			DirAccess.remove_absolute(file + ".new")
	# 2. A file with pieces missing does not hide the whole one.
	for lost: String in ["waiting", "floors", "work", "record"]:
		_clear(file)
		Saves.write(0, d, file)
		DirAccess.rename_absolute(file, file + ".old")
		var bad := d.duplicate(true)
		match lost:
			"waiting": bad.erase("waiting")
			"floors": bad.layout.erase("floors")
			"work": bad.layout.buildings[1].work = {"new": {}}
			"record": bad.layout.buildings[1].work = {}
		var f := FileAccess.open(file, FileAccess.WRITE)
		f.store_var(bad)
		f.close()
		ok("2 without %s the older copy counts" % lost, Saves._read(file).get("data", {}).hash() == d.hash())
	_clear(file)
	# 3. The promise holds to the end, with everything that begins by itself.
	c = City.found(8)
	c.set_job(c.layout.building(2), "new", false)
	c.layout.building(2).rest = false
	c = City.from_data(c.data())
	var f := c.forecast()
	c.end_shift()
	ok("3 somebody new begins after the meal, and it was said", f.food_change == 0 and c.stock("food") == 30, [f, c.stock("food")])
	c = City.found(8)
	var p := Plan.open(c)
	p.draw({"do": "take", "what": "building", "id": 2})
	f = c.forecast(p)
	var then := c.after(p).stock("food")
	c.confirm(p)
	ok("3 a plan says at once what comes back", then == 30 and c.stock("food") == 30)
	c = City.from_data(c.data())
	c.end_shift()
	ok("3 and what follows", c.stock("food") == then + f.food_change)
	# 4. What began by itself yields to the meal.
	c = City.found(8)
	p = Plan.open(c)
	p.draw({"do": "take", "what": "building", "id": 1})
	ok("4 enough for the meal", not c.forecast(p).short)
	c.confirm(p)
	c.end_shift()
	ok("4 both households stay", c.mouths() == 2 and c.stock("food") == 10, [c.mouths(), c.stock("food")])
	ok("4 the next meal is seen coming", c.forecast().short)
	# 5. and the old save: a city from the first version, really saved by it.
	var old := Saves._read("res://tools/first-version.save")
	ok("5 the first version's save is whole", old.state == "good" and old.data.version == 1)
	c = City.from_data(old.data)
	ok("5 a newcomer waits, a mask is one shift old", c.newcomer.name == old.data.newcomer.name and c.layout.building(5).work["new"].done == 1)
	p = Plan.open(c)
	p.draw({"do": "take", "what": "building", "id": 4})
	p.draw({"do": "take", "what": "stair", "index": 0})
	ok("5 an old stair gives back what it cost", p.iron() == -3, p.iron())
	c = City.from_data(c.data())
	p = Plan.open(c)
	p.draw({"do": "take", "what": "building", "id": 4})
	p.draw({"do": "take", "what": "stair", "index": 0})
	ok("5 also after saving again", p.iron() == -3)
	p.draw({"do": "stair", "c": 23, "l": 0, "h": 3, "d": 1})
	ok("5 a new one costs 9", p.iron() == 6)
	c.decide(-1)
	for i in 2:
		f = c.forecast()
		var had := [c.stock("food"), c.stock("iron")]
		c.end_shift()
		ok("5 shift %d as promised" % (c.shift - 1), c.stock("food") == had[0] + f.food_change and c.stock("iron") == had[1] + f.iron_change)
	ok("5 then the next newcomer is ready", not c.newcomer.is_empty() and c.works(c.layout.building(3)) == ["smelt"])
	# 6. More people than masks.
	c = City.found(8)
	c.people.append(Akhu.draw(c.people, c))
	for i in 9:
		c.waiting.append(Akhu.draw(c.people + c.waiting, c))
	var house := c.layout.building(2)
	house.work = {"new": {"done": 2, "paid": {}}}
	house.jobs = ["new"]
	c._progress(house, "new", [])
	ok("6 without a mask the work waits", c.waiting.size() == 9 and "new" in house.jobs)
	c = City.from_data(c.data())
	c.decide(-1)
	ok("6 and comes when one is free", c.waiting.size() == 9 and not "new" in c.layout.building(2).jobs)
	var masks := {}
	for who: Dictionary in c.people + c.waiting:
		masks[who.mask] = true
	ok("6 no mask twice", masks.size() == 13)


func _clear(file: String) -> void:
	for end: String in ["", ".new", ".old"]:
		DirAccess.remove_absolute(file + end)


func _scribble(file: String) -> void:
	var f := FileAccess.open(file, FileAccess.WRITE)
	f.store_string("not a city")
	f.close()


## Masonry comes with a building on an upper floor and stays when that building goes (109).
func masonry() -> void:
	var c := City.found(5)
	c.iron = 20000
	_build(c, [{"do": "pier", "c": 5, "a": 0, "b": 3}, {"do": "pier", "c": 9, "a": 0, "b": 3}])
	ok("walls: none for piers", _walls(c).is_empty())
	_build(c, [{"do": "floor", "from": 4, "to": 10, "l": 3}])
	ok("walls: none for a bare floor", _walls(c).is_empty())
	_build(c, [{"do": "building", "type": "archive", "c": 7, "l": 3}])
	ok("walls: under the building only", _walls(c) == [7, 8, 9, 10], _walls(c))
	var id: int = c.layout.buildings[-1].id
	_build(c, [{"do": "move", "id": id, "c": 4, "l": 3}])
	ok("walls: stay when it moves", _walls(c) == [4, 5, 6, 7, 8, 9, 10], _walls(c))
	_build(c, [{"do": "take", "what": "building", "id": id}])
	ok("walls: stay when it goes", _walls(c).size() == 7)
	c = City.from_data(c.data())
	ok("walls: stay after saving", _walls(c).size() == 7 and Saves.whole(c.data()))
	_build(c, [{"do": "take", "what": "floor", "from": 4, "to": 10, "l": 3}, {"do": "floor", "from": 4, "to": 10, "l": 3}])
	ok("walls: go with the floor", _walls(c).is_empty() and c.layout.floors.size() == 7, _walls(c))
	# An older save knows only true. What stands there gets its walls.
	c = City.from_data(Saves._read("res://tools/first-version.save").data)
	ok("walls: an older city has them", _walls(c) == [27, 28, 29, 30], _walls(c))


func _build(c: City, strokes: Array) -> void:
	var p := Plan.open(c)
	for s: Dictionary in strokes:
		var wrong := p.draw(s)
		ok("walls: %s %s" % [s.do, s.get("what", "")], wrong.is_empty(), wrong)
	c.confirm(p)


func _walls(c: City) -> Array:
	var t := Trim.new()
	t.read(c.layout, {}, {}, {})
	var out := t.walls.keys().map(func(v: Vector2i) -> int: return v.x)
	out.sort()
	return out


## One check for each finding of the review J-024.
func third_review() -> void:
	# 1. A copy that cannot be read just now is not written over, wherever it lies.
	var file := "user://review"
	var c := City.found(8)
	var d := c.data()
	c.end_shift()
	var usual := Saves.opener
	for where: String in ["", ".new", ".old"]:
		_clear(file)
		Saves.write(0, d, file)
		if where:
			DirAccess.rename_absolute(file, file + where)
		var before := FileAccess.get_file_as_bytes(file + where)
		var failed := [0]
		Saves.opener = func(f: String) -> FileAccess:
			failed[0] += 1
			return null if failed[0] == 1 else usual.call(f)
		var wrote := Saves.write(0, c.data(), file)
		Saves.opener = usual
		ok("J-024 1 one failed read of '%s' changes nothing" % where, not wrote and before.size() > 0 and FileAccess.get_file_as_bytes(file + where) == before)
		ok("J-024 1 and the next save works", Saves.write(0, c.data(), file) and Saves._read(file).data.hash() == c.data().hash())
	# 2. Active work needs its record. Work that rests may keep one.
	d = City.found(8).data()
	ok("J-024 2 whole", Saves.whole(d) and "new" in d.layout.buildings[1].jobs)
	d.layout.buildings[1].jobs = []
	ok("J-024 2 work that rests is fine", Saves.whole(d))
	# 3. The first version's save without its newcomer does not hide the whole one.
	_clear(file)
	DirAccess.copy_absolute(ProjectSettings.globalize_path("res://tools/first-version.save"), ProjectSettings.globalize_path(file + ".old"))
	var bad: Dictionary = Saves._read(file).data
	var who: String = bad.newcomer.name
	bad.erase("newcomer")
	var out := FileAccess.open(file, FileAccess.WRITE)
	out.store_var(bad)
	out.close()
	var r := Saves._read(file)
	ok("J-024 3 the older copy counts", r.file == file + ".old" and City.from_data(r.data).newcomer.name == who)
	_clear(file)
	# 4. No slit under buildings that stand one above the other, a little aside.
	var l := Layout.new()
	for x in range(0, 10):
		l.floors[Vector2i(x, 3)] = true
	for x in range(5, 9):
		l.floors[Vector2i(x, 6)] = Layout.WALLED
	for x in range(0, 4):
		l.floors[Vector2i(x, 3)] = Layout.WALLED
	var t := Trim.new()
	t.read(l, {}, {}, {})
	ok("J-024 4 the slit is closed", t.walls.has(Vector2i(4, 3)) and not t.walls.has(Vector2i(9, 3)) and l.floors[Vector2i(4, 3)] is bool)
