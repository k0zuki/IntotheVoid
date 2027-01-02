class_name City
extends RefCounted
## The whole state of one game and its rules for a shift. Draws nothing.
## The same start and the same choices always give the same result.
## Food and iron are counted in tenths, so that a small Danger is not lost in rounding.

enum {SHELL, LIVED, EMPTY}   ## never connected, people live here, its people left

const SAVE_VERSION := 2      ## 2: more than one newcomer can wait. 1 still opens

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
var waiting: Array = []      ## ready, but all places are taken. Decided one by one
var newcomer: Dictionary:    ## the one to decide about now
	get: return waiting[0] if waiting else {}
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
	c._mask_houses_begin()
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


# --- Work ---

## What is done in this building in a shift. Whoever lives in a building with a way
## to the street works by themselves (105). Only the Mask House and the Hinge House ask the
## player what to do, and that is kept in b.jobs.
## way is layout.with_way(), for whoever asks about many buildings at once.
func works(b: Dictionary, way := layout.with_way()) -> Array[String]:
	var out: Array[String] = []
	if b.home != LIVED or not way.has(b.id) or b.id == resting():
		return out
	for j in jobs_of(b):
		if Numbers.all().jobs[j].get("asks"):
			if j in b.jobs:
				out.append(j)
		elif out.is_empty() or does_two(b):
			out.append(j)
	return out


## With little purpose left, the building that was built last stands still. 0 if none.
func resting() -> int:
	return _last_lived().get("id", 0) if purpose < Numbers.all().purpose_low else 0


func mouths() -> int:
	return layout.buildings.filter(func(b: Dictionary) -> bool: return b.home == LIVED).size()


## Which jobs this building knows, its usual work first.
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


## A Mask House with nothing to do begins by itself: it mends, or it makes somebody for
## a free place. It waits if the food for that would be missing at the next meal.
func _mask_houses_begin(events: Array = []) -> void:
	if waiting or fallen:
		return
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		if b.type != "mask-house" or b.home != LIVED or b.jobs or b.get("rest") or not way.has(b.id):
			continue
		if hurt() and job_blocked(b, "mend") == "":
			set_job(b, "mend", true)
			events.append({"kind": "city", "text": "The Mask House begins to mend a mask."})
		elif people.size() + coming().size() < Numbers.all().places and job_blocked(b, "new") == "":
			var price: int = cost_of(b, "new").get("food", 0)
			if food - price * 10 + _harvest().food >= mouths() * Numbers.all().meal * 10:
				set_job(b, "new", true)
				b["by_itself"] = true
				events.append({"kind": "city", "text": "The Mask House begins somebody new%s." % (" for %d food" % price if price else "")})


## Somebody new who was begun without the player's word gives way, if a plan makes
## the next meal too small. Only before the first shift of that work has passed.
func _mask_houses_yield() -> void:
	for b: Dictionary in layout.buildings:
		if "new" in b.jobs and b.get("by_itself") and b.work["new"].done == 0 \
				and food + _harvest().food < mouths() * Numbers.all().meal * 10:
			set_job(b, "new", false)
			b["rest"] = false


## The shifts that are left until somebody new is ready, the next one first.
func coming() -> Array[int]:
	var out: Array[int] = []
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		if "new" in works(b, way):
			out.append(Numbers.all().jobs["new"].shifts - b.work["new"].done)
	out.sort()
	return out


## What all buildings make in one shift, in tenths.
func _harvest() -> Dictionary:
	var sum := {"food": 0, "iron": 0}
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		for j in works(b, way):
			for k: String in sum:
				sum[k] += less_danger(Numbers.all().jobs[j].get(k, 0))
	return sum


## May the usual work and the added part run in the same shift? (76, 79)
func does_two(b: Dictionary) -> bool:
	return b.part and (b.room != "" or not lending(b).is_empty())


## The Hinge House whose floor faces this building and stands still.
func lending(b: Dictionary) -> Dictionary:
	var way := layout.with_way()
	for h: Dictionary in layout.buildings:
		if h.type == "hinge-house" and h.faces == b.id and h.home == LIVED \
				and way.has(h.id) and not "turn" in h.jobs and b in hinge_pair(h):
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


## Tells the Mask House or the Hinge House what to do, or to stop. What a job costs is paid when it is given, and
## comes back if it is taken away before the shift has passed.
func set_job(b: Dictionary, job: String, on: bool) -> String:
	if on == (job in b.jobs):
		return ""
	b["rest"] = not on   # whoever stops a Mask House by hand wants it to rest
	b["by_itself"] = false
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
	for j: String in b.jobs.duplicate():   # one thing at a time (74)
		set_job(b, j, false)
	if Numbers.all().jobs[job].has("shifts") and not b.work.has(job):
		var cost := cost_of(b, job)
		for k: String in cost:
			pay(k, cost[k])
		b.work[job] = {"done": 0, "paid": cost.duplicate()}
	b.jobs.append(job)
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
	for b: Dictionary in plan.now.buildings:
		if plan.is_new(b):
			built[b.type] = built.get(b.type, 0) + 1
	_take_over(plan)
	return true


func _take_over(plan: Plan) -> void:
	for b: Dictionary in layout.buildings:
		if plan.now.building(b.id).is_empty():   # what its people had only begun is paid back
			for j: String in b.jobs.duplicate():
				set_job(b, j, false)
	danger = mini(danger + plan.danger(), 100)
	layout = plan.now
	_after_change()
	_look_for_the_end()
	_mask_houses_yield()
	_mask_houses_begin()


## The city falls when nobody lives here any more (28).
func _look_for_the_end() -> void:
	if mouths() == 0:
		fallen = true


## People move in where there is a way now.
func _after_change() -> void:
	layout.keep_walls()
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		if b.home == SHELL and way.has(b.id):
			b.home = LIVED
		if b.type == "hinge-house":
			var pair := hinge_pair(b)
			if pair and b.faces == 0:
				b.faces = pair[0].id
			elif b.faces > 0 and layout.neighbour(b, "left").get("id") != b.faces \
					and layout.neighbour(b, "right").get("id") != b.faces:
				b.faces = -1   # that neighbour is gone, so the floor must be turned anew
	for b: Dictionary in layout.buildings:
		for j: String in b.jobs.duplicate():
			if b.home == EMPTY or not j in jobs_of(b) or not Numbers.all().jobs[j].get("asks") \
					or (j == "turn" and not hinge_pair(b)):
				set_job(b, j, false)


# --- One shift ---

## Lets one shift pass. Returns what happened, for the evening report.
func end_shift() -> Dictionary:
	var n := Numbers.all()
	var r := {"shift": shift, "leaves": "", "food": 0, "iron": 0, "eaten": 0, "food_change": 0, "iron_change": 0, "short": false, "events": []}
	if fallen or waiting:
		return r
	var had := [stock("food"), stock("iron")]
	var turned: Array = []
	var work := {}
	var way := layout.with_way()
	for b: Dictionary in layout.buildings:
		work[b.id] = works(b, way)
	for b: Dictionary in layout.buildings:
		for j: String in work[b.id]:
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
	_look_for_the_end()
	_mask_houses_begin(r.events)
	# In whole numbers, as the stores show them, after everything that is paid.
	r.food_change = stock("food") - had[0]
	r.iron_change = stock("iron") - had[1]
	shift += 1
	return r


## An amount in tenths, less the Danger in percent.
func less_danger(amount: int) -> int:
	return floori(amount * (100 - danger) / 10.0)


func _progress(b: Dictionary, job: String, events: Array) -> void:
	var all: int = Numbers.all().jobs[job].shifts
	b.work[job].done = mini(b.work[job].done + 1, all)
	# No two wear the same mask. Without one that is free, the finished work waits.
	if b.work[job].done < all or (job == "new" and not Akhu.mask_left(people + waiting)):
		return
	b.work.erase(job)
	b.jobs.erase(job)
	if job == "new":
		var who := Akhu.draw(people + waiting, self)
		if people.size() < Numbers.all().places:
			people.append(who)
			events.append({"kind": "new", "text": "%s the %s received a mask." % [who.name, Akhu.specialty(who)], "who": who})
		else:
			waiting.append(who)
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
	waiting.pop_front()
	var done: int = Numbers.all().jobs["new"].shifts
	for b: Dictionary in layout.buildings:   # somebody finished may have waited for a mask
		if "new" in b.jobs and b.work["new"].done >= done and b.home == LIVED:
			_progress(b, "new", [])
	_mask_houses_begin()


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
		r.short = true
		r.leaves = Numbers.building(_last_lived().type).name
		_one_leaves(r.events, "There was not enough food. The people of the %s left.")


## Guess: the building that was built last empties first, but the fields go last of all.
func _one_leaves(events: Array, text: String) -> void:
	var last := _last_lived()
	if last:
		last.home = EMPTY
		events.append({"kind": "bad", "text": text % Numbers.building(last.type).name, "id": last.id})


func _last_lived() -> Dictionary:
	var last := {}
	for b: Dictionary in layout.buildings:
		if b.home != LIVED:
			continue
		var field: bool = b.type == "glasshouse"
		if last.is_empty() or (field == (last.type == "glasshouse") and b.id > last.id) \
				or (not field and last.type == "glasshouse"):
			last = b
	return last


## The city as it would be once this plan is built. Its iron is not paid yet.
func after(plan: Plan) -> City:
	var c := City.from_data(data())
	var copied := Plan.new()
	copied.base = plan.base
	copied.now = plan.now.copy()
	c._take_over(copied)
	return c


## What the shift would bring if it ended now, or after this plan were built.
func forecast(plan: Plan = null) -> Dictionary:
	return (after(plan) if plan else City.from_data(data())).end_shift()


# --- Saving ---

func data() -> Dictionary:
	return {
		"version": SAVE_VERSION, "seed": game_seed, "dice": dice, "shift": shift,
		"food": food, "iron": iron, "lore": lore, "danger": danger, "purpose": purpose,
		"layout": layout.data(), "built": built.duplicate(), "people": people.duplicate(true),
		"waiting": waiting.duplicate(true), "fallen": fallen,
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
	if d.has("waiting"):
		c.waiting = d.waiting.duplicate(true)
	elif d.get("newcomer"):   # saved by the first version
		c.waiting = [d.newcomer.duplicate(true)]
	if d.version == 1:
		for s: Dictionary in c.layout.stairs:
			s["iron"] = 3   # what it cost then, and what comes back
	c.fallen = d.fallen
	c._after_change()   # takes away the crews' jobs of older saves
	c._look_for_the_end()
	return c
