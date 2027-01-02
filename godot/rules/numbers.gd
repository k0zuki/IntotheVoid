class_name Numbers
extends RefCounted
## Every price and amount, read from numbers.json. Change them there.

static var _all := {}
static var _fronts := {}


static func all() -> Dictionary:
	if _all.is_empty():
		_all = whole(load_json("res://rules/numbers.json"))
	return _all


## Where the door and the moving part of each variant are, in slots from the
## bottom left corner. Written by tools/make_art.py.
static func fronts() -> Dictionary:
	if _fronts.is_empty():
		_fronts = load_json("res://rules/fronts.json")
	return _fronts


static func building(type: String) -> Dictionary:
	return all().buildings[type]


static func part_of(type: String) -> String:
	for p: String in all().parts:
		if all().parts[p].host == type:
			return p
	return ""


static func load_json(path: String) -> Variant:
	return JSON.parse_string(FileAccess.get_file_as_string(path))


## JSON knows only decimals. The rules count in whole numbers.
static func whole(v: Variant) -> Variant:
	if v is float:
		return int(v)
	if v is Dictionary:
		for k in v:
			v[k] = whole(v[k])
	elif v is Array:
		for i in v.size():
			v[i] = whole(v[i])
	return v
