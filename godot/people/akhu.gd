class_name Akhu
extends RefCounted
## Draws one new specialist. Everything about the look is chance (25), only the
## tool shows the specialty. The lists come from the devkit's builder,
## devkit/Source/Akhu-F/source/party.js, and so does the way of drawing: what the
## others already have becomes less likely, and no mask appears twice.

const BODY: Array[String] = ["Slender", "Wiry", "Heavy", "Rounded", "Broad", "Lithe"]
const TALL: Array[String] = ["very short", "short", "of middle height", "tall", "very tall"]
const MASK: Array[String] = ["Drop", "Fourfold", "Flare", "Sixfold", "Arch", "Crest", "Disc",
	"Pendants", "Span", "Notch", "Strata", "Fork", "Petals"]
const OUTFIT: Array[String] = ["Stole", "Ridges", "Mantle", "Double fold", "Cascade", "Pleats"]
const DYE: Array[String] = ["Slate", "Cinder", "Ochre", "Lichen", "Plum", "Verdigris", "Saffron", "Oxblood"]
const SPECIALTY: Array[String] = ["Reader", "Scout", "Mason", "Medic", "Warden", "Envoy"]
const TOOL: Array[String] = ["Echo panes", "Drift weights", "Seam clamp", "Living veil", "Anchor fins", "Paired chimes"]
const NAMES := "Ilo Kes Orra Ven Siv Tal Neli Ulo Keth Oru Tevu Aru Iri Tesh Sen Arni Oti Lum Eso Suvi Len Niru Dos Ruun Enna Iku Tuu Akur Hen Ossa Lio Asha Tana Enu Ushi Im Veth Yru Soh Sesh Seki Ril Khu Oshi Uri Tur Isha Ul Ushe Ne Vora Uzu Erra Orin Ish Tha Iro Veya Evi Um Tol Iru Em Uhe"


static func specialty(p: Dictionary) -> String:
	return SPECIALTY[p.tool]


## Is there a mask that none of these wears?
static func mask_left(others: Array) -> bool:
	return range(MASK.size()).any(func(i: int) -> bool: return not others.any(func(p: Dictionary) -> bool: return p.mask == i))


static func draw(others: Array, chance: City) -> Dictionary:
	var names := Array(NAMES.split(" "))
	for p: Dictionary in others:
		names.erase(p.name)
	var who := {"name": names[int(chance.throw() * names.size())], "cracked": false}
	who.tool = _pick("tool", SPECIALTY.size(), 2.4, others, chance)
	who.body = _pick("body", BODY.size(), 2.4, others, chance)
	who.height = _pick("height", TALL.size(), 2.4, others, chance)
	who.mask = _pick("mask", MASK.size(), 2.4, others, chance)
	who.outfit = _pick("outfit", OUTFIT.size(), 2.4, others, chance)
	who.dye = _pick("dye", DYE.size(), 7.0, others, chance)
	return who


static func _pick(key: String, size: int, rarer: float, others: Array, chance: City) -> int:
	var best := -1.0
	var choice := 0
	for i in size:
		var have := others.filter(func(p: Dictionary) -> bool: return p[key] == i).size()
		var score := chance.throw() / (1.0 + have * rarer)
		if key == "mask" and have:
			continue
		if score > best:
			best = score
			choice = i
	return choice
