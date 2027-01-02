class_name Figure
extends TextureRect
## One specialist on a screen, breathing or walking.

static var _strips := {}

var _who: Dictionary
var _walks := false


static func of(who: Dictionary, size := 128, walks := false) -> Figure:
	var f := Figure.new()
	f._who = who
	f._walks = walks
	f.custom_minimum_size = Vector2(size, size)
	f.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	f.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	f.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var a := AtlasTexture.new()
	a.atlas = strip(who, walks)
	a.region = Rect2(0, 0, 64, 64)
	f.texture = a
	return f


static func strip(who: Dictionary, walks: bool) -> Texture2D:
	var key := "%s %d %d %d %d %d %d %s" % [who.name, who.body, who.height, who.mask, who.outfit, who.dye, who.tool, walks]
	if not _strips.has(key):
		_strips[key] = AkhuSprite.strip(who, walks)
	return _strips[key]


func _process(_delta: float) -> void:
	var fps := 10.0 if _walks else 4.0
	var frame := int(Time.get_ticks_msec() / 1000.0 * fps + int(_who.mask)) % 8
	(texture as AtlasTexture).region.position.x = frame * 64
