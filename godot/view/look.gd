class_name Look
extends RefCounted
## Colours, type and the small pieces that every screen is made of.

const NIGHT := Color("17151e")
const STONE := Color("2a2532")
const EDGE := Color("725243")
const GOLD := Color("f4b96c")
const CREAM := Color("f4dfc0")
const DIM := Color("b3a296")
const BAD := Color("ff8a70")
const GOOD := Color("9fd9b4")

static var _fonts := {}
static var _theme: Theme


static func font(bold := false, title := false) -> Font:
	var key := "title" if title else ("bold" if bold else "plain")
	if not _fonts.has(key):
		var f := FontVariation.new()
		f.base_font = load("res://fonts/%s.ttf" % ("Alegreya" if title else ("AlegreyaSans-Bold" if bold else "AlegreyaSans-Medium")))
		# Figures that all stand on the line and are equally wide.
		f.opentype_features = {"lnum": 1, "tnum": 1}
		if title:
			f.variation_opentype = {"wght": 600}
		_fonts[key] = f
	return _fonts[key]


static func box(fill: Color, border := Color.TRANSPARENT, pad := 10, width := 1) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = fill
	s.border_color = border
	s.set_border_width_all(width if border.a > 0 else 0)
	s.set_corner_radius_all(3)
	s.set_content_margin_all(pad)
	return s


static func theme() -> Theme:
	if _theme:
		return _theme
	var t := Theme.new()
	t.default_font = font()
	t.default_font_size = 18
	t.set_color("font_color", "Label", CREAM)
	t.set_stylebox("panel", "PanelContainer", box(Color(NIGHT, 0.94), EDGE, 14))
	t.set_stylebox("normal", "Button", box(STONE, EDGE, 8))
	t.set_stylebox("hover", "Button", box(STONE.lightened(0.1), GOLD, 8))
	t.set_stylebox("pressed", "Button", box(EDGE, GOLD, 8))
	t.set_stylebox("hover_pressed", "Button", box(EDGE.lightened(0.08), GOLD, 8))
	t.set_stylebox("disabled", "Button", box(Color(STONE, 0.5), Color(EDGE, 0.4), 8))
	t.set_stylebox("focus", "Button", StyleBoxEmpty.new())
	for k: String in ["font_color", "font_hover_color", "font_pressed_color", "font_hover_pressed_color", "font_focus_color"]:
		t.set_color(k, "Button", CREAM)
	t.set_color("font_disabled_color", "Button", Color(DIM, 0.6))
	t.set_stylebox("panel", "TooltipPanel", box(Color(NIGHT, 0.97), EDGE, 8))
	t.set_color("font_color", "TooltipLabel", CREAM)
	t.set_font_size("font_size", "TooltipLabel", 17)
	t.set_constant("separation", "HBoxContainer", 10)
	t.set_constant("separation", "VBoxContainer", 6)
	_theme = t
	return t


static func label(text: String, size := 18, color := CREAM, bold := false, title := false) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", font(bold, title))
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	return l


static func wrapped(text: String, width: float, size := 17, color := DIM) -> Label:
	var l := label(text, size, color)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.custom_minimum_size.x = width
	return l


static func button(text: String, on_press: Callable, enabled := true, tip := "", size := 18) -> Button:
	var b := Button.new()
	b.text = text
	b.disabled = not enabled
	b.tooltip_text = tip
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_override("font", font(true))
	b.add_theme_font_size_override("font_size", size)
	b.pressed.connect(on_press)
	return b


## The one button that matters most on a screen.
static func golden(b: Button) -> Button:
	b.add_theme_stylebox_override("normal", box(GOLD.darkened(0.12), GOLD, 10))
	b.add_theme_stylebox_override("hover", box(GOLD, CREAM, 10))
	b.add_theme_stylebox_override("pressed", box(GOLD.darkened(0.25), CREAM, 10))
	for k: String in ["font_color", "font_hover_color", "font_pressed_color"]:
		b.add_theme_color_override(k, NIGHT)
	return b


static func row(things: Array, gap := 10) -> HBoxContainer:
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", gap)
	h.mouse_filter = Control.MOUSE_FILTER_IGNORE
	for t: Control in things:
		h.add_child(t)
	return h


static func column(things: Array, gap := 6) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", gap)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	for t: Control in things:
		v.add_child(t)
	return v


static func space() -> Control:
	var c := Control.new()
	c.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c


static func signed(v: int) -> String:
	return ("+%d" if v >= 0 else "−%d") % absi(v)


## An amount counted in tenths: 19.6, but 20 and not 20.0.
static func tenths(v: int) -> String:
	return str(floori(v / 10.0)) if v % 10 == 0 else "%.1f" % (v / 10.0)
