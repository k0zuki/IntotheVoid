class_name Saves
extends RefCounted
## Saved games on the disk. A new one is written beside the old one and read back
## before it takes the old one's place. At every moment at least one whole copy exists.

## What a saved city needs, and of which kind. What the loader reads must stand here.
const CITY := {"version": TYPE_INT, "seed": TYPE_INT, "dice": TYPE_INT, "shift": TYPE_INT,
	"food": TYPE_INT, "iron": TYPE_INT, "lore": TYPE_INT, "danger": TYPE_INT, "purpose": TYPE_INT,
	"layout": TYPE_DICTIONARY, "built": TYPE_DICTIONARY, "people": TYPE_ARRAY, "fallen": TYPE_BOOL}
const LAYOUT := {"west": TYPE_INT, "east": TYPE_INT, "next_id": TYPE_INT, "floors": TYPE_DICTIONARY,
	"piers": TYPE_ARRAY, "bridges": TYPE_ARRAY, "stairs": TYPE_ARRAY, "lifts": TYPE_ARRAY, "buildings": TYPE_ARRAY}
const PARTS := {"piers": ["c", "a", "b"], "bridges": ["c", "w", "l"], "stairs": ["c", "l", "h", "d"], "lifts": ["g", "a", "b"]}
const BUILDING := {"id": TYPE_INT, "type": TYPE_STRING, "variant": TYPE_STRING, "c": TYPE_INT, "l": TYPE_INT,
	"part": TYPE_BOOL, "room": TYPE_STRING, "home": TYPE_INT, "jobs": TYPE_ARRAY, "work": TYPE_DICTIONARY, "faces": TYPE_INT}
const PERSON := {"name": TYPE_STRING, "cracked": TYPE_BOOL, "tool": TYPE_INT, "body": TYPE_INT, "height": TYPE_INT,
	"mask": TYPE_INT, "outfit": TYPE_INT, "dye": TYPE_INT}

## How a file is opened for reading. Only the checks put something else here.
static var opener := func(file: String) -> FileAccess: return FileAccess.open(file, FileAccess.READ)


static func path(place: int) -> String:
	return "user://city-%d.save" % place


## {state: "none", "good" or "bad", data, file, unread}
## unread: a copy before the good one is there, but could not be read just now. What is in it
## nobody knows, so nothing may be written over it.
static func read(place: int) -> Dictionary:
	return _read(path(place))


static func _read(file: String) -> Dictionary:
	var found := false
	var unread := false
	# The second and third exist only if a save was interrupted at the last moment.
	for end: String in ["", ".new", ".old"]:
		if FileAccess.file_exists(file + end):
			found = true
			var d: Variant = _open(file + end)
			if d == null:
				unread = true
			elif d:
				return {"state": "good", "data": d, "file": file + end, "unread": unread}
	return {"state": "bad" if found else "none", "data": {}, "file": "", "unread": unread}


## The saved city. Empty if the file holds no whole one, null if it could not be read.
static func _open(file: String) -> Variant:
	var f: FileAccess = opener.call(file)
	if f == null:
		return null
	# store_var writes the length first, and a shorter file was cut off.
	if f.get_length() < 8 or f.get_32() + 4 > f.get_length():
		return {}
	f.seek(0)
	var d: Variant = f.get_var()
	if f.get_error() != OK:
		return null
	return d if d is Dictionary and whole(d) else {}


## Is everything there that the loader reads?
static func whole(d: Dictionary) -> bool:
	if not _has(d, CITY) or not d.version in [1, City.SAVE_VERSION] or not _has(d.layout, LAYOUT):
		return false
	for k: String in PARTS:
		for p: Variant in d.layout[k]:
			if not p is Dictionary or not PARTS[k].all(func(n: String) -> bool: return p.get(n) is int):
				return false
	if not d.layout.floors.keys().all(func(c: Variant) -> bool: return c is Vector2i):
		return false
	for b: Variant in d.layout.buildings:
		if not b is Dictionary or not _has(b, BUILDING) or not Numbers.all().buildings.has(b.type) \
				or not b.variant in ["a", "b", "c"]:
			return false
		for j: Variant in b.work:
			if not b.work[j] is Dictionary or not b.work[j].get("done") is int or not b.work[j].get("paid") is Dictionary:
				return false
		# Work that goes on for several shifts has its record, or the next shift cannot go on with it.
		for j: Variant in b.jobs:
			if not Numbers.all().jobs.has(j) or (Numbers.all().jobs[j].has("shifts") and not b.work.has(j)):
				return false
	# The first version always kept one newcomer, empty if there was none. The second keeps a row.
	var waiting: Variant = d.get("waiting")
	if d.version == 1:
		if not d.get("newcomer") is Dictionary:
			return false
		waiting = [d.newcomer] if d.newcomer else []
	return waiting is Array and (d.people + waiting).all(func(p: Variant) -> bool: return p is Dictionary and _has(p, PERSON))


static func _has(d: Dictionary, needed: Dictionary) -> bool:
	return needed.keys().all(func(k: String) -> bool: return d.has(k) and typeof(d[k]) == needed[k])


static func write(place: int, data: Dictionary, file := "") -> bool:
	if file == "":
		file = path(place)
	# First the copy that can be read goes to the first position, so that nothing below touches it.
	var before := _read(file)
	if before.unread:
		return false
	var good: String = before.file
	if good != "" and good != file and not _put(good, file):
		return false
	var f := FileAccess.open(file + ".new", FileAccess.WRITE)
	if f == null:
		return false
	var done := f.store_var(data)
	f.close()
	var written: Variant = _open(file + ".new")
	if not done or not written or written.hash() != data.hash():
		DirAccess.remove_absolute(file + ".new")
		return false
	if good != "" and not _put(file, file + ".old"):
		return false
	if not _put(file + ".new", file) or not _open(file):
		if good != "":
			_put(file + ".old", file)
		return false
	DirAccess.remove_absolute(file + ".old")
	return true


## Moves a file to a place whose old content is no longer needed.
static func _put(from: String, to: String) -> bool:
	if FileAccess.file_exists(to) and DirAccess.remove_absolute(to) != OK:
		return false
	return DirAccess.rename_absolute(from, to) == OK
