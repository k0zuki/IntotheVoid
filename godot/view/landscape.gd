class_name Landscape
extends Node2D
## The landscape "Last light" behind the city, with its clouds, and the hour of the day.
## Everything here follows ChatGPT's study in art/concepts/weighhouse-day/index.html.
## The day is only to be seen: the rules know shifts and no hours.

## One shift is the day, the next the night (108). In each the light goes on by itself
## as far as the second hour and waits there for the end of the shift.
const DAY := [6.25, 19.25]
const NIGHT := [20.75, 4.6]
const LAST_LIGHT := 19.25
const LEFT := 197.0            ## the landscape begins this far left of the city's picture
const WIDE := 2824.0           ## after this distance a trail of cloud comes round again
const FROM := -2000.0          ## how far the sky reaches
const TO := 3700.0
## picture, x, y, width, pixels a second, strength
const TRAILS := [
	[3, 65, 58, 446, 6.1, .22], [1, 480, 108, 339, 7.2, .25], [3, 1140, 4, 653, 6.6, .17], [0, 2120, 59, 612, 7.4, .32],
	[0, 250, 176, 488, 10.8, .43], [3, 821, 170, 445, 9.5, .28], [1, 1660, 139, 513, 10.2, .34], [1, 2550, 210, 405, 9.9, .45],
	[2, 6, 290, 378, 13.2, .57], [1, 872, 232, 472, 13.7, .5], [2, 1520, 198, 613, 13.1, .6], [1, 2160, 324, 475, 14, .62]]

var hour := LAST_LIGHT
var runs := false              ## whether the day goes on by itself
var near := Node2D.new()       ## the sea of clouds in front of the street; the city places it
var stones: Array[ShaderMaterial] = []   ## everything that takes the light of the hour

var _time := 0.0
var _sweep := 0.0              ## hours that are still to pass quickly
var _left := 0.0               ## hours until the light waits
var _shown := -1.0
var _day: Dictionary
var _horizon := ShaderMaterial.new()
var _tints := {}
var _moving: Array = []


func _init() -> void:
	_day = Numbers.load_json("res://view/day.json")


func _ready() -> void:
	var back := Painter.new(func(on: Painter) -> void:
		on.draw_texture_rect(CityView.tex("sky/sky-d"), Rect2(FROM, -400, TO - FROM, 1500), false))
	_horizon.shader = load("res://view/horizon.gdshader")
	_horizon.set_shader_parameter("stars", _stars())
	back.material = _horizon
	add_child(back)
	for k: String in ["wind", "haze", "near", "far"]:
		_tints[k] = ShaderMaterial.new()
		_tints[k].shader = load("res://view/cloud.gdshader")
	_cloud(self, "wind", _paint_trails)
	_cloud(self, "haze", func(on: Painter) -> void:
		_band(on, "mist", 8.25 * _time + 318 - LEFT, 275, .19)
		_band(on, "current", 15.2 * _time + 120 - LEFT, 322, .33)
		_band(on, "mist", 18.75 * _time - 620 - LEFT, 467, .29))
	_cloud(self, "far", func(on: Painter) -> void: _band(on, "cloud-sea", 10.5 * _time - 395, 610, 1))
	_cloud(near, "near", func(on: Painter) -> void: _band(on, "cloud-sea", 19.7 * _time - LEFT, 0, 1))


func _cloud(into: Node, tint: String, paint: Callable) -> void:
	var p := Painter.new(paint)
	p.material = _tints[tint]
	p.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	into.add_child(p)
	_moving.append(p)


func _paint_trails(on: Painter) -> void:
	for t: Array in TRAILS:
		var im := CityView.tex("sky/wind-%d" % t[0])
		var size := Vector2(t[3], t[3] * im.get_height() / float(im.get_width()))
		var x := fmod(t[1] + t[4] * _time, WIDE) - LEFT - WIDE
		while x < TO:
			if x + size.x > FROM:
				on.draw_texture_rect(im, Rect2(Vector2(x, t[2]), size), false,
					Color(1, 1, 1, t[5] * (.92 + .08 * sin(_time * .21 + t[1]))))
			x += WIDE


func _band(on: Painter, file: String, shift: float, y: float, strength: float) -> void:
	var im := CityView.tex("sky/" + file)
	var h := im.get_height()
	on.draw_texture_rect_region(im, Rect2(FROM, y, TO - FROM, h),
		Rect2(fposmod(FROM - shift, im.get_width()), 0.5, TO - FROM, h - 1), Color(1, 1, 1, strength), false, false)


func _process(delta: float) -> void:
	_time += delta
	if _sweep > 0:
		var step := minf(_sweep, delta * maxf(2.0, _sweep * 2.6))
		_sweep -= step
		hour = fmod(hour + step, 24)
	elif runs and _left > 0:
		var next := _later(hour, delta * 24 / _day.day_seconds)
		_left -= fposmod(next - hour, 24)
		hour = next
	if absf(hour - _shown) > 0.01:
		_light()
	for m: Painter in _moving:
		m.queue_redraw()


static func is_day(shift: int) -> bool:
	return shift % 2 == 1


## Goes on to the light of this shift, quickly if one shift has just ended.
func begin_shift(shift: int, quickly: bool) -> void:
	var half: Array = DAY if is_day(shift) else NIGHT
	_left = fposmod(half[1] - half[0], 24)
	if quickly:
		_sweep = fposmod(half[0] - hour, 24)
	else:
		_sweep = 0
		set_hour(half[0])


func set_hour(h: float) -> void:
	hour = h
	_light()


## Dawn and dusk take half as long again as the other hours, and the rest is shorter for it.
func _later(h: float, by: float) -> float:
	for p: Array in _day.pace:
		if h < p[0]:
			return fmod(h + by / p[1], 24)
	return fmod(h + by, 24)


## Mixes the two lights between which the hour lies.
func _light() -> void:
	_shown = hour
	var all: Array = _day.lights
	var i := all.size() - 1
	while all[i].hour > hour:
		i -= 1
	var j := (i + 1) % all.size()
	var f := smoothstep(0.0, 1.0, (hour - all[i].hour) / ((all[j].hour if j else 24.0) - all[i].hour))
	var parts := [[all[i], 1.0 - f, i], [all[j], f, j]]

	var original := 0.0
	var high := 0.0
	var ice := 0.0
	var stars := 0.0
	var boxes: Array[Vector4] = []
	var colors: Array[Vector4] = []
	var ramps := Image.create(256, 2, false, Image.FORMAT_RGBAF)
	for p: Array in parts:
		var l: Dictionary = p[0]
		stars += l.stars * p[1]
		if l.sky:
			high += p[1] if l.name in ["Morning", "High day"] else 0.0
			ice += p[1] if l.name in ["Midnight", "Nightfall"] else 0.0
			for k in 2:
				var c := _ramp(l, "land" if k else "sky")
				for x in 256:
					ramps.set_pixel(x, k, ramps.get_pixel(x, k) + c[x] * p[1])
		else:
			original += p[1]
		for v: Array in l.veils:
			boxes.append(Vector4(v[0], v[1], v[2], v[3]))
			colors.append(Vector4(v[4] / 255.0, v[5] / 255.0, v[6] / 255.0, v[7] * p[1]))
	while boxes.size() < 6:
		boxes.append(Vector4(0, 0, 1, 1))
		colors.append(Vector4.ZERO)
	_horizon.set_shader_parameter("ramps", ImageTexture.create_from_image(ramps))
	_horizon.set_shader_parameter("original", original)
	_horizon.set_shader_parameter("highlight", high)
	_horizon.set_shader_parameter("ice", ice)
	_horizon.set_shader_parameter("star_weight", stars)
	_horizon.set_shader_parameter("veil_box", boxes)
	_horizon.set_shader_parameter("veil_color", colors)

	for k: String in _tints:
		var stops: Array[Vector4] = [Vector4.ZERO, Vector4.ZERO, Vector4.ZERO, Vector4.ZERO]
		for p: Array in parts:
			for s: int in p[0][k].size():
				var c := Color(p[0][k][s])
				stops[s] += Vector4(c.r * c.a, c.g * c.a, c.b * c.a, c.a) * p[1]
		_tints[k].set_shader_parameter("stops", stops)
		_tints[k].set_shader_parameter("last", float(all[i][k].size() - 1))

	var s: Array = range(7).map(func(n: int) -> float: return lerpf(all[i].stone[n], all[j].stone[n], f))
	for m in stones:
		m.set_shader_parameter("times", Vector3(s[0], s[1], s[2]))
		m.set_shader_parameter("plus", Vector3(s[3], s[4], s[5]))
		m.set_shader_parameter("side", s[6])


var _known := {}


func _ramp(l: Dictionary, which: String) -> Array:
	var key: String = l.name + which
	if not _known.has(key):
		const AT := [0, 48, 74, 99, 124, 148, 174, 200, 255]
		var out: Array[Color] = []
		var k := 1
		for x in 256:
			if x > AT[k]:
				k += 1
			out.append(Color(l[which][k - 1]).lerp(Color(l[which][k]), float(x - AT[k - 1]) / (AT[k] - AT[k - 1])))
		_known[key] = out
	return _known[key]


## The 1750 stars of the study, from its own row of chance numbers.
func _stars() -> ImageTexture:
	var im := Image.create(1672, 276, false, Image.FORMAT_RGBA8)
	var seed_now := [9034]
	var dice := func() -> float:
		seed_now[0] = (seed_now[0] * 1664525 + 1013904223) & 0xffffffff
		return seed_now[0] / 4294967296.0
	for j in 1750:
		var x: float = dice.call() * 1672
		var band := 227 - .107 * x - 62 * sin(x * .0021 - 1.6)
		var y: float = dice.call() * 320 if j < 750 else band + (dice.call() + dice.call() + dice.call() - 1.5) * 82
		var strong: float = pow(dice.call(), 4)
		var size: float = pow(dice.call(), 3)
		var shine: float = dice.call()
		var alpha := (.11 + .87 * strong) * clampf((276 - y) / 146, 0, 1)
		if y < 0 or alpha < .025:
			continue
		if shine > .935 and strong > .35:
			var r := 5 + size * 3
			for dy in range(-8, 9):
				for dx in range(-8, 9):
					var a := alpha * .5 * pow(maxf(0, 1 - Vector2(dx, dy).length() / r), 2)
					_dot(im, int(x) + dx, int(y) + dy, Color8(143, 196, 255), a)
		var c := Color("ffd4ba") if shine < .12 else Color("a1ceff") if shine < .55 else Color("e5f4ff")
		var wide := 2 if size > .87 and strong > .38 else 1
		for dy in wide:
			for dx in wide:
				_dot(im, int(x) + dx, int(y) + dy, c, alpha)
	return ImageTexture.create_from_image(im)


static func _dot(im: Image, x: int, y: int, c: Color, a: float) -> void:
	if a > 0 and x >= 0 and y >= 0 and x < im.get_width() and y < im.get_height():
		var old := im.get_pixel(x, y)
		im.set_pixel(x, y, old.blend(Color(c, a)) if old.a > 0 else Color(c, a))
