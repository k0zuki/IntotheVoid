class_name Saves
extends RefCounted
## Saved games on the disk. A new one is written beside the old one and read back
## before it takes the old one's place, so a failed save never costs a good one.

const NEEDED := ["version", "seed", "dice", "shift", "food", "iron", "lore", "danger", "purpose",
	"layout", "built", "people", "fallen"]


static func path(place: int) -> String:
	return "user://city-%d.save" % place


## {state: "none", "good" or "bad", data}
static func read(place: int) -> Dictionary:
	var found := false
	# The second and third exist only if a save was interrupted at the last moment.
	for end: String in ["", ".new", ".old"]:
		var file := path(place) + end
		if FileAccess.file_exists(file):
			found = true
			var d := _open(file)
			if d:
				return {"state": "good", "data": d}
	return {"state": "bad" if found else "none", "data": {}}


static func _open(file: String) -> Dictionary:
	var f := FileAccess.open(file, FileAccess.READ)
	# store_var writes the length first, and a shorter file was cut off.
	if f == null or f.get_length() < 8 or f.get_32() + 4 > f.get_length():
		return {}
	f.seek(0)
	var d: Variant = f.get_var()
	if not d is Dictionary or not d.has_all(NEEDED) or not int(d.version) in [1, City.SAVE_VERSION]:
		return {}
	return d if d.layout is Dictionary and d.layout.has("buildings") else {}


static func write(place: int, data: Dictionary, file := "") -> bool:
	if file == "":
		file = path(place)
	var f := FileAccess.open(file + ".new", FileAccess.WRITE)
	if f == null:
		return false
	var whole := f.store_var(data)
	f.close()
	if not whole or _open(file + ".new").hash() != data.hash():
		DirAccess.remove_absolute(file + ".new")
		return false
	if FileAccess.file_exists(file):
		DirAccess.remove_absolute(file + ".old")
		if DirAccess.rename_absolute(file, file + ".old") != OK:
			return false
	if DirAccess.rename_absolute(file + ".new", file) != OK:
		DirAccess.rename_absolute(file + ".old", file)
		return false
	DirAccess.remove_absolute(file + ".old")
	return true
