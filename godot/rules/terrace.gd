class_name Terrace
extends RefCounted
## Plan a single upper deck against the actual grid. No mutations to the live plan.
## Every suggested stroke must pass the same checks as a hand-placed part.

static func propose(plan: Plan, deck: Dictionary, house := {}, reverse := false) -> Dictionary:
	var n := plan.now
	var l: int = deck.l
	var a := mini(deck.from, deck.to)
	var b := maxi(deck.from, deck.to)
	if l < 1 or l >= Layout.HEIGHT or not n.in_wing(a) or not n.in_wing(b) or (a < Layout.GATE) != (b < Layout.GATE):
		return {}
	# Touching an existing floor makes one continuous span. Reuse its supports.
	while n.ground(a - 1, l):
		a -= 1
	while n.ground(b + 1, l):
		b += 1
	var supports := _supports(n, a, b, l, reverse)
	if supports.is_empty():
		return {}
	var steps: Array = []
	for p: Dictionary in supports:
		if p.has("do"):
			steps.append(p)
	steps.append(deck)
	if house:
		steps.append(house)
	var draft := Plan.new()
	draft.base = plan.base
	draft.now = n
	draft.game_seed = plan.game_seed
	draft.built = plan.built
	for s: Dictionary in steps:
		var error := draft.draw(s)
		if error:
			return {"error": error}
	return {"steps": steps, "iron": draft.iron() - plan.iron(),
		"connected": draft.now.reached().has(Vector2i(a, l))}


## Shortest chain of pier heads. Existing heads are free, and an existing
## floor cannot receive a second pier through its surface. Prefer outer heads
## on a tie. R switches to the more inset arrangement of equal cost.
static func _supports(n: Layout, a: int, b: int, l: int, inset: bool) -> Array:
	var limit: Dictionary = Numbers.all().pier
	var heads := {}
	for p: Dictionary in n.piers:
		heads[Vector2i(p.c, p.b)] = p
	var paths := {}
	var best := {}
	for x in range(a, b + 1):
		var head: Dictionary = heads.get(Vector2i(x, l), {})
		if not head:
			if n.ground(x, l):
				continue
			var foot := l - 1
			while foot > 0 and not n.ground(x, foot):
				foot -= 1
			if l - foot > limit.high or (foot > 0 and not heads.has(Vector2i(x, foot))):
				continue
			if n.piers.any(func(p: Dictionary) -> bool: return p.c == x and p.a < l and p.b > foot):
				continue
			head = {"do": "pier", "c": x, "a": foot, "b": l}
		var cost := int(head.has("do"))
		var path := {}
		if x - a <= limit.beyond:
			path = {"cost": cost, "items": [head]}
		for y in range(maxi(a, x - limit.apart), x):
			if not paths.has(y):
				continue
			var prev: Dictionary = paths[y]
			var chain := {"cost": prev.cost + cost, "items": prev.items + [head]}
			# Test endings before pruning. Even a two-slot deck needs two heads.
			if b - x <= limit.beyond and _better(chain, best, inset):
				best = chain
			if _better(chain, path, inset):
				path = chain
		if path:
			paths[x] = path
	return best.get("items", [])


static func _better(a: Dictionary, b: Dictionary, inset: bool) -> bool:
	if not b or a.cost != b.cost:
		return not b or a.cost < b.cost
	var width: int = a.items[-1].c - a.items[0].c
	var other: int = b.items[-1].c - b.items[0].c
	return width < other if inset else width > other
