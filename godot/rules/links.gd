class_name Links
extends RefCounted
## One deliberately chosen connection from a particular terrace to the street
## network. Layout checks every candidate, including doors and moving parts.
static func find(n: Layout, target: Vector2i, reached: Dictionary) -> Array:
	var opts: Array = []
	if target.y <= 0 or not n.ground(target.x, target.y) or reached.has(target):
		return opts
	var l := target.y
	var a := target.x
	var b := target.x
	while n.ground(a - 1, l):
		a -= 1
	while n.ground(b + 1, l):
		b += 1
	var rules := Numbers.all()
	for d: int in [-1, 1]:
		var edge := a if d < 0 else b
		for width in range(1, rules.bridge.wide + 1):
			var other := edge + d * (width + 1)
			if not n.ground(other, l):
				continue
			if reached.has(Vector2i(other, l)):
				opts.append({"do": "bridge", "c": mini(edge, other) + 1, "w": width, "l": l})
			break
	for g in range(a, b + 2):
		for level in range(maxi(0, l - rules.lift.high), mini(Layout.HEIGHT, l + rules.lift.high + 1)):
			if level == l:
				continue
			if reached.has(Vector2i(g - 1, level)) or reached.has(Vector2i(g, level)):
				if n.ground(g, level) or n.ground(g - 1, level):
					opts.append({"do": "lift", "g": g, "a": mini(level, l), "b": maxi(level, l)})
	for top in range(a, b + 1):
		for h in range(1, mini(l, rules.stair.high) + 1):
			for d: int in [0, -1, 1]:
				var foot := Vector2i(top - h * d, l - h)
				if reached.has(foot) or reached.has(foot - Vector2i(d, 0)):
					opts.append({"do": "stair", "c": foot.x, "l": foot.y, "h": h, "d": d})
	var good: Array = []
	for s: Dictionary in opts:
		var candidate := n.copy()
		match s.do:
			"lift": candidate.lifts.append(s)
			"bridge": candidate.bridges.append(s)
			"stair": candidate.stairs.append(s)
		if candidate.problem().is_empty() and candidate.reached().has(target):
			good.append(s)
	# Put an example of each type up front, then the remaining placements.
	# Preserve left-to-right order within a type so R does not jump on mouse movement.
	var first: Array = []
	var rest: Array = []
	var seen := {}
	for s: Dictionary in good:
		var kind: String = s.do
		if kind == "stair" and s.d != 0:
			kind = "diagonal"
		if seen.has(kind):
			rest.append(s)
		else:
			first.append(s)
			seen[kind] = true
	return first + rest
