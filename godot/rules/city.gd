class_name City
extends RefCounted
## The whole state of one game and its rules for a shift. Draws nothing.
## The same start and the same choices always give the same result.
## Food and iron are counted in tenths, so that a small Danger is not lost in rounding.

enum {SHELL, LIVED, EMPTY}   ## never connected, people live here, its people left

const SAVE_VERSION := 1

var game_seed := 1
var dice := 1                ## state of the chance, moves on with every draw
var shift := 1
var food := 0                ## tenths
var iron := 0                ## tenths
var lore := 0
var danger := 0
var purpose := 10
var layout := Layout.new()
var built := {}              ## type -> how many were ever built
var people: Array = []       ## at most 4 specialists
var newcomer := {}           ## ready, but all places are taken
var fallen := false


static func found(new_seed: int) -> City:
	var n: Dictionary = Numbers.all().start
	var c := City.new()
	c.game_seed = new_seed
	c.dice = new_seed
	c.food = n.food * 10
	c.iron = n.iron * 10
	c.lore = n.lore
	c.danger = n.danger
	c.purpose = n.purpose
	for s: Dictionary in n.buildings:
		var b := new_building(c.layout.next_id, s.type, variant(new_seed, s.type, c.built.get(s.type, 0)), s.c, s.l)
		b.home = LIVED
		b.jobs = s.jobs.duplicate()
		c.layout.next_id += 1
		c.layout.buildings.append(b)
		c.built[s.type] = c.built.get(s.type, 0) + 1
	for i: int in n.people:
		c.people.append(Akhu.draw(c.people, c))
	return c


static func new_building(id: int, type: String, v: String, c: int, l: int) -> Dictionary:
	return {"id": id, "type": type, "variant": v, "c": c, "l": l, "part": false, "room": "",
		"home": SHELL, "jobs": [], "work": {}, "faces": 0}


## Chance picks the variant (91). It depends only on the game and on how many of
## this kind were built before.
static func variant(s: int, type: String, serial: int) -> String:
	var x := hash("%d %s %d" % [s, type, serial]) & 0xffffffff
	for i in 3:
		x = _step(x)
	return ["a", "b", "c"][int(x / 4294967296.0 * 3)]


static func _step(x: int) -> int:
	return (x * 1664525 + 1013904223) & 0xffffffff


## The next throw, from 0 up to but not including 1.
func throw() -> float:
	dice = _step(dice)
	return dice / 4294967296.0


# --- Crews and work ---

## Crews that can work: one from each building where people live and can leave.
func crews() -> int:
	var way := layout.with_way()
	var sum := 0
	for b: Dictionary in layout.buildings:
		if b.home == LIVED and way.has(b.id):
			sum += 1
	if purpose < Numbers.all().purpose_low:
		sum -= 1
	return maxi(sum, 0)


func crews_used() -> int:
	var sum := 0
	for b: Dictionary in layout.buildings:
		for j: String in b.jobs:
			sum += Numbers.all().jobs[j].crews
	return sum


func crews_free() -> int:
	return crews() - crews_used()


func mouths() -> int:
	return layout.buildings.filter(func(b: Dictionary) -> bool: return b.home == LIVED).size()


## Which jobs this building offers.
func jobs_of(b: Dictionary) -> Array[String]:
	var out: Array[String] = []
	match b.type:
		"glasshouse": out.append("grow")
		"foundry": out.append("smelt")
		"mask-house": out.append_array(["new", "mend"])
		"archive": out.append("read")
		"workshop": out.append("make")
		"hinge-house": out.append("turn")
	if b.part:
		out.append(Numbers.all().parts[Numbers.part_of(b.type)].job)
	return out


## May the usual work and the added part run in the same shift? (76, 79)
func does_two(b: Dictionary) -> bool:
	return b.part and (b.room != "" or not lending(b).is_empty())


## The Hinge House whose floor faces this building and stands still.
func lending(b: Dictionary) -> Dictionary:
	var way := layout.with_way()
	for h: Dictionary in layout.buildings:
		if h.type == "hinge-house" and h.faces == b.id and h.home == LIVED \
				and way.has(h.id) and not "turn" in h.jobs and hinge_pair(h):
			return h
	return {}


## The two neighbours of a Hinge House, or nothing if the pair is not complete.
func hinge_pair(h: Dictionary) -> Array:
	var out: Array = []
	for side: String in ["left", "right"]:
		var b := layout.neighbour(h, side)
		if b.is_empty() or not b.part or b.room != "":
			return []
		out.append(b)
	return out


## Why this job cannot be given right now. Empty if it can.
func job_blocked(b: Dictionary, job: String) -> String:
	var n: Dictionary = Numbers.all().jobs[job]
	if job in b.jobs:
		return ""
	if b.home == EMPTY:
		return "Nobody lives here any more."
	if not layout.with_way().has(b.id):
		return "No way to the street."
	if job == "turn" and not hinge_pair(b):
		return "Needs a building 4 wide on each side, each with its added part inside."
	if job == "mend" and not hurt():
		return "Nobody has a cracked mask."
	if job == "new" and not newcomer.is_empty():
		return "First decide about %s." % newcomer.name
	var freed := 0
	if not does_two(b):
		for j: String in b.jobs:
			freed += Numbers.all().jobs[j].crews
	if crews_free() + freed < n.crews:
		return "Needs %d free crew%s." % [n.crews, "" if n.crews == 1 else "s"]
	for k: String in cost_of(b, job):
		if stock(k) < cost_of(b, job)[k]:
			return "Needs %d %s." % [cost_of(b, job)[k], k]
	return ""


func hurt() -> bool:
	return people.any(func(p: Dictionary) -> bool: return p.cracked)


func stock(k: String) -> int:
	match k:
		"food": return floori(food / 10.0)
		"iron": return floori(iron / 10.0)
	return lore


func pay(k: String, amount: int) -> void:
	match k:
		"food": food -= amount * 10
		"iron": iron -= amount * 10
		"lore": lore -= amount


## What is still to be paid to begin. Work that was paused is already paid.
func cost_of(b: Dictionary, job: String) -> Dictionary:
	if b.work.has(job) or (job == "new" and people.is_empty()):
		return {}
	return Numbers.all().jobs[job].get("cost", {})


## Gives a job or takes it back. What a job costs is paid when it is given, and
## comes back if it is taken away before the shift has passed.
func set_job(b: Dictionary, job: String, on: bool) -> String:
	if on == (job in b.jobs):
		return ""
	if not on:
		b.jobs.erase(job)
		if b.work.has(job) and b.work[job].done == 0:
			for k: String in b.work[job].paid:
				pay(k, -int(b.work[job].paid[k]))
			b.work.erase(job)
		return ""
	var why := job_blocked(b, job)
	if why:
		return why
	if not does_two(b):
		for j: String in b.jobs.duplicate():
			set_job(b, j, false)
	if Numbers.all().jobs[job].has("shifts") and not b.work.has(job):
		var cost := cost_of(b, job)
		for k: String in cost:
			pay(k, cost[k])
		b.work[job] = {"done": 0, "paid": cost.duplicate()}
	b.jobs.append(job)
	if job == "turn":   # while the floor turns, it lends its room to nobody
		for o in hinge_pair(b):
			if o.jobs.size() > 1:
				set_job(o, o.jobs[-1], false)
	return ""


## Settles an empty building again.
func settle(b: Dictionary) -> String:
	var price: int = Numbers.all().settle_food
	if b.home != EMPTY:
		return ""
	if purpose <= 0:
		return "Nobody wants to begin again without a purpose."
	if not layout.with_way().has(b.id):
		return "No way to the street."
	if stock("food") < price:
		return "Needs %d food." % price
	pay("food", price)
	b.home = LIVED
	return ""


# --- Building ---

func can_pay(plan: Plan) -> bool:
	return plan.iron() * 10 <= iron


## Pays for the plan and makes it the city.
func confirm(plan: Plan) -> bool:
	if not can_pay(plan) or plan.now.problem():
		return false
	iron -= plan.iron() * 10
	danger = mini(danger + plan.danger(), 100)
	for b: Dictionary in plan.now.buildings:
		if plan.is_new(b):
			built[b.type] = built.get(b.type, 0) + 1
	layout = plan.now
	_after_change()
	return true


## People move in where there is a way now, and nobody works where there is none.
func _after_change() -> void:
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		if b.home == SHELL and way.has(b.id):
			b.home = LIVED
		if b.type == "hinge-house":
			var pair := hinge_pair(b)
			if pair and b.faces == 0:
				b.faces = pair[0].id
			elif b.faces > 0 and layout.building(b.faces).is_empty():
				b.faces = -1   # that neighbour is gone, so the floor must be turned anew
	for b: Dictionary in layout.buildings:
		for j: String in b.jobs.duplicate():
			if not way.has(b.id) or b.home != LIVED or not j in jobs_of(b) \
					or (j == "turn" and not hinge_pair(b)):
				set_job(b, j, false)
		if b.jobs.size() > 1 and not does_two(b):
			set_job(b, b.jobs[-1], false)
	_trim_crews()


## If there are fewer crews than work, the youngest buildings stop first.
func _trim_crews() -> void:
	var order := layout.buildings.duplicate()
	order.sort_custom(func(a: Dictionary, b: Dictionary) -> bool: return a.id > b.id)
	for b: Dictionary in order:
		while crews_free() < 0 and b.jobs:
			set_job(b, b.jobs[-1], false)


# --- One shift ---

## Lets one shift pass. Returns what happened, for the evening report.
func end_shift() -> Dictionary:
	var n := Numbers.all()
	var r := {"shift": shift, "food": 0, "iron": 0, "eaten": 0, "events": []}
	if fallen or not newcomer.is_empty():
		return r
	var turned: Array = []
	for b: Dictionary in layout.buildings:
		for j: String in b.jobs.duplicate():
			var job: Dictionary = n.jobs[j]
			r.food += less_danger(job.get("food", 0))
			r.iron += less_danger(job.get("iron", 0))
			if job.has("shifts"):
				_progress(b, j, r.events)
			if j == "turn":
				turned.append(b)
	food += r.food
	iron += r.iron
	for h: Dictionary in turned:
		_turn(h, r.events)
	_meal(r)
	if not n.only_this_build.purpose_stands_still:
		purpose = maxi(purpose - 1, 0)
	if purpose == 0:
		_one_leaves(r.events, "Without a purpose, the people of the %s gave up.")
	_after_change()
	if mouths() == 0:
		fallen = true
	shift += 1
	return r


## An amount in tenths, less the Danger in percent.
func less_danger(amount: int) -> int:
	return floori(amount * (100 - danger) / 10.0)


func _progress(b: Dictionary, job: String, events: Array) -> void:
	b.work[job].done += 1
	if b.work[job].done < Numbers.all().jobs[job].shifts:
		return
	b.work.erase(job)
	b.jobs.erase(job)
	if job == "new":
		var who := Akhu.draw(people, self)
		if people.size() < Numbers.all().places:
			people.append(who)
			events.append({"kind": "new", "text": "%s the %s received a mask." % [who.name, Akhu.specialty(who)], "who": who})
		else:
			newcomer = who
	elif job == "mend":
		for p: Dictionary in people:
			if p.cracked:
				p.cracked = false
				events.append({"kind": "new", "text": "The mask of %s is whole again." % p.name, "who": p})
				break


## All four places are taken. index -1 keeps them all.
func decide(index: int) -> void:
	if index >= 0:
		people[index] = newcomer
	newcomer = {}


func _turn(h: Dictionary, events: Array) -> void:
	h.jobs.erase("turn")
	var pair := hinge_pair(h)
	if pair:
		var to: Dictionary = pair[1] if h.faces == pair[0].id else pair[0]
		h.faces = to.id
		events.append({"kind": "city", "text": "The floor of the Hinge House now faces the %s." % Numbers.building(to.type).name})


func _meal(r: Dictionary) -> void:
	var need: int = mouths() * Numbers.all().meal * 10
	r.eaten = mini(need, food)
	food -= r.eaten
	if r.eaten < need:
		_one_leaves(r.events, "There was not enough food. The people of the %s left.")


## Guess: the building that was built last empties first.
func _one_leaves(events: Array, text: String) -> void:
	var last := {}
	for b: Dictionary in layout.buildings:
		if b.home == LIVED and (last.is_empty() or b.id > last.id):
			last = b
	if last:
		last.home = EMPTY
		events.append({"kind": "bad", "text": text % Numbers.building(last.type).name, "id": last.id})


## What the shift would bring if it ended now.
func forecast() -> Dictionary:
	return City.from_data(data()).end_shift()


# --- Saving ---

func data() -> Dictionary:
	return {
		"version": SAVE_VERSION, "seed": game_seed, "dice": dice, "shift": shift,
		"food": food, "iron": iron, "lore": lore, "danger": danger, "purpose": purpose,
		"layout": layout.data(), "built": built.duplicate(), "people": people.duplicate(true),
		"newcomer": newcomer.duplicate(true), "fallen": fallen,
	}


static func from_data(d: Dictionary) -> City:
	var c := City.new()
	c.game_seed = d.seed
	c.dice = d.dice
	c.shift = d.shift
	c.food = d.food
	c.iron = d.iron
	c.lore = d.lore
	c.danger = d.danger
	c.purpose = d.purpose
	c.layout = Layout.from_data(d.layout)
	c.built = d.built.duplicate()
	c.people = d.people.duplicate(true)
	c.newcomer = d.newcomer.duplicate(true)
	c.fallen = d.fallen
	return c
