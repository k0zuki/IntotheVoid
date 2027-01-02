class_name Architect
extends Hand
## A plan has two layers. The tracing is a disposable proposal. Only the player's
## individual clicks enter Plan and appear in the bill, history or saved city.

var tracing: Array = []
var tab := 0
var _source: Layout
var _reached := {}
var _routes := {}
var _last_key: Array = []
var _last_offer := {}


func take_up(new_tool: String, new_type := "") -> void:
	super.take_up(new_tool, new_type)
	tracing.clear()
	_last_key.clear()
	match tool:
		"building": tab = 0
		"pier", "floor", "street": tab = 1
		"route", "stair", "lift", "bridge": tab = 2
		"part", "room", "move", "take": tab = 3


func hint() -> String:
	if tracing:
		return "Click the highlighted piece or press Space to place it. Esc releases the tracing."
	match tool:
		"building": return "Point above the city to sketch supports, or place directly on a floor. R changes the pier spacing."
		"floor": return "Drag a floor at the height you want. Click to mark a span between existing piers."
		"pier": return "Click for a pier, drag up for height. R cycles 1–3 levels. Upper piers align with the ones below."
		"route": return "Point at a disconnected building or floor. R cycles available links. Click to place the one shown."
		"": return "Pick a piece below. You can start with a building, even above an empty stretch of street."
	return super.hint()


static func name_of(s: Dictionary) -> String:
	match s.do:
		"building": return Numbers.building(s.type).name
		"floor": return "%d-slot floor" % (absi(s.to - s.from) + 1)
		"pier": return "Pier  ·  %d high" % (s.b - s.a)
		"stair": return "Straight stair" if s.d == 0 else "Slanting stair"
		"part": return "Fitting"
		"room": return "Side room"
		"take": return "Remove " + s.what
	return s.do.capitalize()


func _empty(message: String) -> Dictionary:
	return {"stroke": {}, "iron": 0, "problem": {}, "note": message}


func _offer(plan: Plan, s: Dictionary) -> Dictionary:
	var attempt := plan.attempt(s)
	var answer := {"stroke": s, "problem": attempt.problem, "iron": plan.cost_of(attempt.layout) - plan.iron()}
	if attempt.problem:
		return answer
	var after: Layout = attempt.layout
	var reached := after.reached()
	var connected: Array = []
	var lost: Array = []
	for b: Dictionary in after.buildings:
		var old := plan.now.building(b.id)
		var was: bool = old and _reached.has(Vector2i(old.c, old.l))
		var now := reached.has(Vector2i(b.c, b.l))
		if now and not was:
			connected.append(b)
		elif not now and (was or not old or (s.do in ["move", "swap"] and b.id == s.id)):
			lost.append(b)
	answer.connected = connected
	answer.lost = lost
	return answer


func aim(at: Vector2, plan: Plan) -> Dictionary:
	if _source != plan.now:
		_source = plan.now
		_reached = _source.reached()
		_routes.clear()
		_last_key.clear()
	if tracing:
		var o := _offer(plan, tracing[0])
		o.trace = tracing
		o.pinned = true
		o.active = _over(at, tracing[0])
		return o
	if tool == "route":
		return _link(at, plan)
	if tool == "building":
		return _house(at, plan)
	if tool == "floor":
		return _span(at, plan)
	if tool == "pier":
		var pier: Dictionary = _piers(at, plan.now)[0]
		if drawing() and absf(at.y - _start.y) > 0.3:
			turn = 0
		pier.b = pier.a + 1 + (pier.b - pier.a - 1 + turn) % int(Numbers.all().pier.high)
		return _offer(plan, pier)
	var base := super.aim(at, plan)
	if not base.stroke:
		var hints := {"move": "Pick a building to move", "room": "Point at a Glasshouse or Archive",
			"part": "Point at a Glasshouse or Archive", "take": "Point at a piece to remove"}
		return _empty(hints.get(tool, ""))
	return _offer(plan, base.stroke)


## Prefer a supported floor or a roof line within one slot of the cursor.
## A roof only supplies alignment. It never counts as a support.
func _house(at: Vector2, plan: Plan) -> Dictionary:
	var n := plan.now
	var size := Numbers.building(type)
	var p: Vector2i = _places(at, size.w, size.h, n)[0]
	var y := maxf(0, at.y - float(size.h) * .5)
	if not n.ground(p.x, p.y) and y >= 1:
		for b: Dictionary in n.buildings:
			var z := Layout.size_of(b)
			var roof: int = b.l + z.y
			if b.c < p.x + size.w and b.c + z.x > p.x and absf(y - roof) < 1:
				p.y = roof
	var s := {"do": "building", "type": type, "variant": plan.next_variant(type), "c": p.x, "l": p.y}
	var key := [type, p, turn % 2]
	if key == _last_key:
		return _last_offer
	var answer := _offer(plan, s)
	if answer.problem and p.y > 0 and p.y + size.h <= Layout.HEIGHT:
		var deck := {"do": "floor", "from": p.x, "to": p.x + size.w - 1, "l": p.y}
		if range(size.w).any(func(i: int) -> bool: return not n.ground(p.x + i, p.y)):
			answer = _suggest(plan, deck, s, answer)
	_last_key = key
	_last_offer = answer
	return answer


func _span(at: Vector2, plan: Plan) -> Dictionary:
	var deck: Dictionary = _floors(at, plan.now)[0]
	if deck.from == deck.to:
		var left := -999
		var right := 999
		for p: Dictionary in plan.now.piers:
			if p.b != deck.l:
				continue
			if p.c <= deck.from:
				left = maxi(left, p.c)
			if p.c > deck.to:
				right = mini(right, p.c)
		if right - left <= Numbers.all().pier.apart:
			deck.from = left
			deck.to = right
	var key := ["floor", deck.from, deck.to, deck.l, turn % 2]
	if key == _last_key:
		return _last_offer
	var answer := _offer(plan, deck)
	if answer.problem and deck.from != deck.to:
		answer = _suggest(plan, deck, {}, answer)
	_last_key = key
	_last_offer = answer
	return answer


func _suggest(plan: Plan, deck: Dictionary, house: Dictionary, original: Dictionary) -> Dictionary:
	var proposal := Terrace.propose(plan, deck, house, turn % 2 == 1)
	if proposal.has("error"):
		original.problem = proposal.error
		return original
	if not proposal:
		if deck.l > Numbers.all().pier.high and plan.now.in_wing(deck.from) and plan.now.in_wing(deck.to):
			original.problem = Layout.no("Build a lower terrace first. Upper piers must line up within 3 levels.")
		return original
	return {"trace": proposal.steps, "iron": proposal.iron, "stroke": proposal.steps[-1],
		"problem": {}, "sketch": true, "has_way": proposal.connected}


func _link(at: Vector2, plan: Plan) -> Dictionary:
	var n := plan.now
	var b := n.building_at(Vector2i(at.floor()))
	var target := Vector2i(floori(at.x), roundi(at.y))
	if b:
		target = Vector2i(b.c, b.l)
	if not n.ground(target.x, target.y):
		return _empty("Point at a floor or building")
	if _reached.has(target):
		return _empty("Already connected to the street")
	while n.ground(target.x - 1, target.y):
		target.x -= 1
	if not _routes.has(target):
		_routes[target] = Links.find(n, target, _reached)
	var options: Array = _routes[target]
	if not options:
		return _empty("No single link fits here. Try a landing on a lower floor.")
	var o := _offer(plan, options[turn % options.size()])
	o.note = "R   %d / %d" % [1 + turn % options.size(), options.size()]
	return o


static func _over(at: Vector2, step: Dictionary) -> bool:
	match step.do:
		"building":
			var size := Numbers.building(step.type)
			return Rect2(step.c, step.l, size.w, size.h).grow(.15).has_point(at)
		"floor":
			var a := mini(step.from, step.to)
			return Rect2(a, step.l - .5, absi(step.to - step.from) + 1, 1).has_point(at)
		"pier":
			return Rect2(step.c, step.a, 1, step.b - step.a).grow(.16).has_point(at)
	return false


## Pinning commits nothing. Every later call draws at most one stroke.
func place(plan: Plan, o: Dictionary, by_key := false) -> bool:
	if not o or o.problem or not o.stroke:
		return false
	if o.get("sketch"):
		tracing = o.trace.duplicate()
		turn = 0
		return true
	if tracing and (o.stroke != tracing[0] or not (by_key or o.get("active"))):
		return false
	if plan.draw(o.stroke):
		return false
	if tracing:
		tracing.pop_front()
	held = 0
	turn = 0
	return true
