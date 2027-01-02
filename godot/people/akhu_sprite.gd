class_name AkhuSprite
extends RefCounted
## Draws one generated Akhu, 64 x 64 pixels, eight frames of standing or walking.
## The devkit's builder carried over line by line, from sprites.js, garments.js and
## masks.js in devkit/Source/Akhu-F/source. tools/compare_sprites.cjs checks that
## both draw exactly the same. Do not improve the picture here: it is art.

const S := 64
const INK := 0x1100f18
const SHADOW := 0x1211b28
const VOID := 0x1080610
const CLOTH := "17151e 231e27 302832 403139 543e3b 725243 906347 c28a56 f4b96c"
const CREAM := "4b3336 795340 9c6d50 be8b5a dba66c e9be86 f4d3a0 ffe6b4 fff3d3"
const AMBER := "532632 732c1d 984322 b66421 d6852d f1a735 ffc95b ffe192 fff2b7"
const DYED: Array[String] = [
	"181722 222337 2c3047 404565 545a79 717496 9898ab c6a787 fcc778",
	"271320 421d20 632521 893221 aa4523 c95b26 e68132 f5a549 ffd590",
	"24161d 39202a 523125 6e422b 895831 b77539 dd9952 f9bc72 ffdb9a",
	"15191f 21232a 323532 434934 62653f 7d8057 a6a474 d5bf89 f7d99d",
	"211521 311831 43213e 5d3150 804561 a56374 c58383 eaa37a ffd394",
	"111420 15202c 1a313b 23484d 356268 527f7c 82a293 bfb887 f7d99d",
	"24191d 442220 6b3924 995222 ba7121 da8c2c f8b645 ffc966 ffe394",
	"1b1321 2b1624 441d27 63242a 80312c a04631 c36940 e5965a f4bb81",
]
## Shoulder half-width, waist, hip, stance, limb radius, stride, lean.
const BUILDS := [
	[6, 5, 6, 3, 2, 9, 0], [6, 5, 6, 3, 2, 8, 3], [11, 10, 11, 6, 3, 8, 0],
	[7, 7, 9, 4, 2, 7, 0], [10, 7, 8, 4, 3, 10, 0], [7, 5, 6, 4, 2, 10, 1]]
const GAIT_X := [1, .52, 0, -.55, -1, -.67, -.05, .66]
const GAIT_Y := [0, 0, 0, 0, 1, 4, 5, 2]
const SWAY := [0, 1, 2, 1, 0, -1, -2, -1]

static var _masks: Array = []

var _cells := PackedInt32Array()
var A: PackedInt32Array
var B: PackedInt32Array
var K: PackedInt32Array
var F: PackedInt32Array


## One strip of eight frames as a texture, standing or walking.
static func strip(who: Dictionary, walking := false) -> ImageTexture:
	var sheet := Image.create_empty(S * 8, S, false, Image.FORMAT_RGBA8)
	for f in 8:
		sheet.blit_rect(AkhuSprite.new().frame(who, walking, f), Rect2i(0, 0, S, S), Vector2i(f * S, 0))
	return ImageTexture.create_from_image(sheet)


static func _palette(words: String) -> PackedInt32Array:
	var out := PackedInt32Array()
	for w in words.split(" "):
		out.append(w.hex_to_int() | 0x1000000)
	return out


static func _r(v: float) -> int:
	return floori(v + .5)


static func _load_masks() -> void:
	var file: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://people/masks.json"))
	for m: Dictionary in file.masks:
		var points: Array = []
		var rim: Array = []
		var used := {}
		for j: int in m.rows.size():
			var row: String = m.rows[j]
			for i in row.length():
				if row[i] != " ":
					var at := Vector2i(i + int(m.x), j + int(m.y))
					points.append([at, String(file.glaze[row[i]]).substr(1).hex_to_int() | 0x1000000])
					used[at] = true
		for p: Array in points:
			for side: Vector2i in [Vector2i(-1, 0), Vector2i(1, 0), Vector2i(0, -1), Vector2i(0, 1)]:
				if not used.has(p[0] + side):
					used[p[0] + side] = true
					rim.append(p[0] + side)
		_masks.append([points, rim])


func _pix(x: float, y: float, c: int) -> void:
	var i := _r(x)
	var j := _r(y)
	if i >= 0 and i < S and j >= 0 and j < S:
		_cells[j * S + i] = c


func _rect(x: float, y: float, w: float, h: float, c: int) -> void:
	for i in _r(h):
		for j in _r(w):
			_pix(_r(x) + j, _r(y) + i, c)


func _line(x0: float, y0: float, x1: float, y1: float, c: int) -> void:
	var x := _r(x0)
	var y := _r(y0)
	var a := _r(x1)
	var b := _r(y1)
	var n := maxi(absi(a - x), absi(b - y))
	if n == 0:
		_pix(x, y, c)
		return
	for i in n + 1:
		_pix(x + float((a - x) * i) / n, y + float((b - y) * i) / n, c)


func _path(c: int, ...p: Array) -> void:
	for i in range(2, p.size(), 2):
		_line(p[i - 2], p[i - 1], p[i], p[i + 1], c)


func _poly(c: int, ...p: Array) -> void:
	var y0 := S
	var y1 := -1
	for i in range(0, p.size(), 2):
		p[i] = _r(p[i])
		p[i + 1] = _r(p[i + 1])
		y0 = mini(y0, p[i + 1])
		y1 = maxi(y1, p[i + 1])
	for y in range(y0, y1):
		var xs: Array[float] = []
		var j := p.size() - 2
		for i in range(0, p.size(), 2):
			var a: int = p[i + 1]
			var b: int = p[j + 1]
			if (a <= y and b > y) or (b <= y and a > y):
				xs.append(p[i] + float((y - a) * (p[j] - p[i])) / (b - a))
			j = i
		xs.sort()
		for i in range(0, xs.size() - 1, 2):
			for x in range(_r(xs[i]), _r(xs[i + 1]) + 1):
				_pix(x, y, c)
	p.append(p[0])
	p.append(p[1])
	for i in range(2, p.size(), 2):
		_line(p[i - 2], p[i - 1], p[i], p[i + 1], c)


func frame(who: Dictionary, walk: bool, f: int) -> Image:
	var body: int = who.body
	var height: int = who.height
	var outfit: int = who.outfit
	var tool: int = who.tool
	var build: Array = BUILDS[body]
	var sw: int = build[0]
	var ww: int = build[1]
	var hw: int = build[2]
	var stance: int = build[3]
	var lr: int = build[4]
	var stride: int = build[5]
	var lean: int = build[6]
	var H: int = [45, 48, 51, 54, 55][height]
	A = _palette(DYED[who.dye])
	B = _palette(CLOTH)
	K = _palette(CREAM)
	F = _palette(AMBER)
	_cells.resize(S * S)
	_cells.fill(0)
	var bob: int = ([0, 1, 0, -1, 0, 1, 0, -1] if walk else [0, 0, -1, -1, -1, 0, 0, 0])[f]
	var trail: int = [-2, -1, 0, 0, -1, -2, -3, -3][f] if walk else (-1 if f > 4 else 0)
	var x: int = [26, 25, 26, 27, 25, 26][tool]
	var y := 60 - H + bob
	var hx := x + lean + (1 if walk else 0)
	var hy := y + 1
	var sy := y + 15
	var waist := 60 - _r(H * .49) + bob
	var hip := 60 - _r(H * .37) + bob
	var sh := x + _r(lean * .65)
	var chest := sh + _r(sw * .45)
	var l := x - hw
	var r := x + hw
	var top := sh - sw
	var left := sh - sw - 1
	var right := sh + sw
	var bottom: int = hip + [11, 5, 8, 11, 9, 12][outfit]
	var hem: int = l + trail - [4, 1, 2, 2, 3, 2][outfit]
	# Reach follows the tool, not the outfit.
	var beat := (0 if walk else (-1 if SWAY[f] > 1 else 0))
	var carry := waist + beat
	var high := tool == 0 or tool == 5
	var tx: int = x + maxi(sw, 7) + [11, 10, 6, 6, 7, 14][tool] + (lean if high else 0)
	var ty: int = carry + ([5, 4, 2, 0, 0][height] if high else 0)
	var swing := _r(-GAIT_X[f] * 6) if walk else 0
	var lift := _r(absi(swing) / 3.0)
	var near := [left + swing - 1, sy + 16 - lift]
	var far := [right + 1 - swing, sy + 15 - lift]
	match tool:
		0:
			near = [left - 1 + _r(swing * .8), sy + 16 - lift]
			far = [tx - 1, ty + 1]
		1:
			near = [left - 2 + _r(swing * .7), sy + 15 - lift]
			far = [tx + 3, ty - 5]
		2:
			near = [tx - 6, ty + 1]
			far = [tx + 7, ty + 1]
		3:
			near = [tx - 7, ty - 1]
			far = [tx + 6, ty - 1]
		4:
			far = [tx - 1, ty + 1]
		5:
			far = [tx - 1, ty - 4]
	var arm := [left, right, x, sy, lr, outfit, near, far]
	_arm(false, arm)
	_hand(far, false)
	if outfit in [0, 4, 5]:
		_poly(A[0], l, waist, r, waist, r + 1, bottom + 1, x, bottom - 1, hem, bottom + 3)
		_poly(_palette(DYED[1])[3] if outfit == 4 else K[3], hem + 1, bottom - 1, l + 3, hip - 5, l + 2, bottom + 1)
	for is_near: bool in [false, true]:
		_leg(is_near, walk, f, x, hip, stance, stride, lr, outfit)
	var g := {"x": x, "sy": sy, "waist": waist, "hip": hip, "sh": sh, "chest": chest, "l": l, "r": r,
		"top": top, "left": left, "right": right, "bottom": bottom, "hem": hem, "sw": sw, "ww": ww,
		"hw": hw, "trail": trail, "outfit": outfit}
	_garment_body(g)
	# Rear cowl with reflected light.
	var px := hx + (1 if walk and f == 2 else 0)
	var py := hy
	_poly(INK, px - 6, py + 3, px - 3, py, px + 1, py, px + 5, py + 2, px + 5, py + 9, px + 2, sy - 1, px - 5, sy - 4)
	_poly(B[2], px - 6, py + 4, px - 3, py, px + 2, py, px - 1, py + 5, px, sy - 3, px - 4, sy - 5)
	_path(B[4], px - 5, py + 4, px - 2, py + 1, px + 1, py)
	_path(B[6], px - 6, py + 6, px - 6, py + 4, px - 4, py + 1, px - 2, py)
	_line(px - 4, py + 1, px - 2, py, B[8])
	_line(px - 4, py + 4, px - 3, py + 8, B[3])
	if outfit == 0 or outfit == 1:
		_line(top, sy - 3, chest - 3, sy - 1, K[4] if outfit == 0 else A[5])
		_line(top, sy - 4, chest - 3, sy - 2, A[2])
	if _masks.is_empty():
		_load_masks()
	var tile: Array = _masks[who.mask]
	for p: Vector2i in tile[1]:
		_pix(px + p.x, py + p.y, INK)
	for p: Array in tile[0]:
		_pix(px + p[0].x, py + p[0].y, p[1])
	_tool(tool, tx, ty, far, walk, f)
	_arm(true, arm)
	_hand(near, true)
	_garment_front(g)
	return _outlined()


## One pixel of outline around everything.
func _outlined() -> Image:
	var img := Image.create_empty(S, S, false, Image.FORMAT_RGBA8)
	for v in S:
		for u in S:
			var j := v * S + u
			var c := _cells[j]
			if c == 0 and ((u > 0 and _cells[j - 1]) or (u < S - 1 and _cells[j + 1])
					or (v > 0 and _cells[j - S]) or (v < S - 1 and _cells[j + S])):
				c = INK
			if c:
				img.set_pixel(u, v, Color8((c >> 16) & 255, (c >> 8) & 255, c & 255))
	return img


func _leg(near: bool, walk: bool, f: int, x: int, hip: int, stance: int, stride: int, lr: int, outfit: int) -> void:
	var k := f if near else (f + 4) % 8
	var dir := -1 if near else 1
	var step := _r(stride * GAIT_X[k]) if walk else dir * (stance + 1)
	var foot_x := x + step
	var foot_y: int = 57 - (GAIT_Y[k] if walk else (0 if near else 1))
	var sx := x + dir * _r(stance * .65)
	var top_y := hip - 3
	var knee_x: int = x + (_r(step * .48) + [2, 2, 1, 0, 0, 2, 5, 4][k] if walk else dir * stance)
	var knee_y := _r((hip + foot_y) * .5) - _r((57 - foot_y) * .4)
	var u := lr + (1 if outfit == 1 or outfit == 2 else 0)
	var v := lr
	var w := lr + 1
	var c := 2 if near else 1
	_poly(INK, sx - u - 1, top_y, sx + u + 1, top_y, knee_x + w, knee_y, foot_x + v, foot_y, foot_x - v, foot_y, knee_x - w, knee_y + 1)
	_poly(B[c], sx - u, top_y, sx + u, top_y, knee_x + w - 1, knee_y, foot_x + v - 1, foot_y, foot_x - v, foot_y, knee_x - w, knee_y)
	_poly(B[c + 1], sx - u, top_y, sx + 1, top_y, knee_x - 1, knee_y + 1, foot_x - v + 1, foot_y - 3, knee_x - w, knee_y)
	_path(B[c + 2], sx - u, top_y + 1, knee_x - u, knee_y, knee_x - 1, knee_y - 1)
	_path(B[0], knee_x + w - 1, knee_y - 1, knee_x + 1, knee_y + 1, foot_x - 1, foot_y - 2)
	if near:
		_line(knee_x - u, knee_y - 1, knee_x - w + 1, knee_y + 1, B[6])
		_pix(knee_x - w, knee_y, B[7])
		_line(knee_x + 1, knee_y + 1, foot_x - v + 1, foot_y - 2, B[4])
	var b := foot_x
	var q := foot_y
	var tip := 1 if walk and k == 4 else 0
	_rect(b - v, q - 3, v * 2 + 1, 4, B[0])
	_line(b - v, q - 3, b + v - 1, q - 3, B[c + 2])
	_pix(b - v, q - 3, B[c + 4])
	_poly(INK, b - v, q - 1, b + v, q - 1, b + v + 2, q + 1 + tip, b + v + 2, q + 2 + tip, b - v, q + 2)
	_poly(B[c], b - v, q, b + 1, q - 1, b + v + 1, q + 1 + tip, b - v, q + 1)
	_line(b - v, q + 1, b - 1, q + 1, B[c + 1])
	_pix(b - v, q, B[c + 3])
	if near:
		_line(b + 1, q, b + 2, q, B[5])
		_pix(b + 3, q + 1, B[6])
		_pix(b - v, q, B[7])
		_line(b - v + 1, q - 2, b - 1, q - 2, B[5])
		_line(b - v, q + 1, b + v, q + 1, B[4])
	else:
		_line(b + 1, q, b + 2, q, B[4])


func _arm(front: bool, o: Array) -> void:
	var left: int = o[0]
	var right: int = o[1]
	var x: int = o[2]
	var sy: int = o[3]
	var lr: int = o[4]
	var outfit: int = o[5]
	var near: Array = o[6]
	var hand: Array = near if front else o[7]
	var a: int = hand[0]
	var b: int = hand[1]
	var shoulder := left + 1 if front else right - 1
	var reach: bool = near[0] > x + 1 if front else true
	var e := _r((shoulder + a) * .5) - (2 if front else 0) if reach else _r((shoulder + a) * .5) - 1
	var j := maxi(sy + 6, mini(sy + 12, b + 3)) if reach else sy + 8
	var u := lr + 1
	var v := lr
	var P := K if outfit == 3 else (A if outfit == 2 or outfit == 5 else B)
	var d := 4 if outfit == 3 else (2 if front else 1)
	_sleeve(front, P, shoulder, sy + 1, e, j, u, u, d)
	_rect(e - u + 1, j - u + 1, 2 * u - 1, 2 * u - 1, P[d])
	_sleeve(front, P, e, j, a, b, u + (1 if outfit == 3 else 0), v, d)
	if front:
		_pix(e - u, j, A[7])
		_pix(e - u, j - 1, A[6])
		if not reach:
			_line(e - u, j, e - u + 1, j + 3, A[6])
			_line(e - u + 1, j + 1, e, j, P[d + 2])


func _sleeve(front: bool, P: PackedInt32Array, x0: int, y0: int, x1: int, y1: int, w0: int, w1: int, d: int) -> void:
	var dx := float(x1 - x0)
	var dy := float(y1 - y0)
	var far := sqrt(dx * dx + dy * dy)
	if far == 0:
		far = 1
	var nx := -dy / far
	var ny := dx / far
	if ny > 0:
		nx = -nx
		ny = -ny
	for band: Array in [[-1.15, 1.15, INK], [-.85, .85, P[d]], [-.1, .85, P[d + 1]]]:
		var u: float = band[0]
		var v: float = band[1]
		_poly(band[2], x0 + nx * w0 * u, y0 + ny * w0 * u, x1 + nx * w1 * u, y1 + ny * w1 * u,
			x1 + nx * w1 * v, y1 + ny * w1 * v, x0 + nx * w0 * v, y0 + ny * w0 * v)
	_line(x0 + nx * w0 * .8, y0 + ny * w0 * .8, x1 + nx * w1 * .8, y1 + ny * w1 * .8, P[d + 2])
	if front:
		_line(x0 + nx * w0, y0 + ny * w0, x0 + dx * .38 + nx * w0, y0 + dy * .38 + ny * w0, P[d + 3])
		_pix(x0 + dx * .35 + nx * w0, y0 + dy * .35 + ny * w0, A[7])
	var t := .69
	var m := x0 + t * dx
	var n := y0 + t * dy
	_line(m + nx * w1, n + ny * w1, m - nx * w1, n - ny * w1, P[d - 1])
	_line(m + nx * w1 - dx / far, n + ny * w1 - dy / far, m - dx / far, n - dy / far, P[d + 2])


func _hand(at: Array, front: bool) -> void:
	var a: int = at[0]
	var b: int = at[1]
	var d := 3 if front else 2
	_rect(a - 2, b - 1, 4, 4, INK)
	_rect(a - 1, b - 1, 3, 3, B[d])
	_line(a - 1, b - 1, a + 1, b - 1, B[d + 2])
	_pix(a - 1, b, B[d + 2])
	_pix(a + 1, b + 1, SHADOW)
	_pix(a - 1, b + 2, B[d - 1])
	if front:
		_pix(a - 1, b - 1, B[d + 3])
		_pix(a - 1, b, B[d + 2])
		_pix(a, b + 1, B[4])


func _tool(tool: int, X: int, Y: int, far: Array, walk: bool, f: int) -> void:
	match tool:
		0:
			for j in 3:
				var a := X - 6 + 4 * j
				var b := Y - 12 + j
				_poly(INK, a - 1, b + 3, a + 5, b - 2, a + 5, b + 6, a - 1, b + 11)
				_poly(F[3], a, b + 3, a + 4, b - 1, a + 4, b + 5, a, b + 10)
				_poly(F[4], a, b + 3, a + 4, b - 1, a + 3, b + 4, a, b + 7)
				_path(F[7], a, b + 9, a, b + 3, a + 4, b - 1)
				_line(a + 1, b + 7, a + 4, b + 4, F[6])
				_pix(a + 3, b + 4, F[8])
				_pix(a + 2, b + 6, F[7])
				_line(a + 4, b - 1, a + 4, b + 5, F[5])
				if (f + j) % 4 == 1:
					_line(a + 1, b + 4, a + 3, b + 2, F[7])
			_rect(X - 7, Y, 15, 3, INK)
			_rect(X - 6, Y, 13, 2, B[4])
			_line(X - 6, Y, X + 6, Y, F[6])
			_hand(far, false)
			_pix(X - 1, Y, B[7])
		1:
			var b := Y - 5
			var drift: int = [1, 0, -1, -3, -5, -6, -5, -2][f] if walk else _r(SWAY[f] * .57) - 3
			_rect(X - 2, b, 14, 4, INK)
			_rect(X - 1, b, 12, 3, K[4])
			_line(X - 1, b, X + 9, b, K[7])
			for j in 3:
				var a := X + j * 5
				var y1 := b + 9 + 3 * j
				var x1 := a + drift
				_pix(a, b + 1, B[2])
				_line(a, b + 3, x1, y1, B[6])
				_rect(x1 - 1, y1, 3, 3, B[1])
				_pix(x1, y1 - 1, B[3])
				_pix(x1 - 1, y1, B[7])
				_pix(x1, y1 + 1, B[5])
				_pix(x1, y1 + 2, F[6])
			_line(X + 1, b - 1, X + 4, b - 1, B[5])
			_pix(X + 3, b, SHADOW)
		2:
			_rect(X - 8, Y - 3, 17, 8, INK)
			for j in 3:
				var y := Y - 2 + j * 3
				_line(X - 4, y, X + 4, y, F[6])
				_line(X - 4, y + 1, X + 4, y + 1, F[3])
				_pix(X + 1, y, F[8])
			for q: int in [-1, 1]:
				var a := X + q * 7
				_rect(a - 1, Y - 3, 3, 8, B[2])
				_line(a - 1, Y - 3, a + 1, Y - 3, B[5])
				_line(a - q * 2, Y - 4, a + q, Y - 4, K[3])
				_line(a + q, Y - 2, a + q, Y + 2, B[4])
				_pix(a, Y - 3, K[5])
				_line(a, Y - 3, a - q * 3, Y - 3, K[5])
				_line(a - q * 3, Y - 3, a - q * 3, Y + 5, K[4])
				_line(a - q * 2, Y - 3, a - q * 2, Y + 4, K[6])
				_pix(a - q * 3, Y - 2, K[8])
				_line(a - q * 2, Y + 5, a, Y + 5, B[2])
				_line(a - q * 3, Y - 3, a - q * 3, Y + 1, K[7])
		3:
			_poly(INK, X - 7, Y - 3, X, Y - 1, X + 6, Y - 3, X + 6, Y + 3, X, Y + 5, X - 7, Y + 3)
			_poly(K[4], X - 6, Y - 2, X, Y, X + 5, Y - 2, X + 5, Y + 2, X, Y + 4, X - 6, Y + 2)
			_path(K[8], X - 5, Y - 2, X - 1, Y, X + 2, Y, X + 5, Y - 2)
			_path(K[6], X - 5, Y + 2, X, Y + 3, X + 5, Y + 2)
			_path(K[7], X - 3, Y, X - 1, Y + 2, X + 3, Y)
			for a: int in [X - 7, X + 5]:
				_rect(a, Y - 3, 2, 7, K[4])
				_line(a, Y - 3, a, Y + 2, K[7])
				_pix(a, Y - 3, K[8])
				_pix(a + 1, Y + 2, K[2])
		4:
			var a := X - 2
			var b := Y + 18 if walk else 58
			for j in 5:
				var u := a + 3 * j
				var v := Y + 1 + (2 if walk else 3) * j
				_rect(u - 1, v, 4, b - v, INK)
				_rect(u, v + 1, 2, b - v - 2, B[2])
				_line(u, v + 1, u, b - 2, F[3] if j > 0 else B[5])
				_line(u, v, u + 1, v + 1, K[5])
				_pix(u, v, K[7])
				if j > 0:
					_line(u, v + 3, u, b - 6, F[5])
				_pix(u + 1, v + 2, B[5])
				if v + 8 < b:
					_line(u + 1, v + 4, u + 1, v + 7, B[3])
			_rect(a - 2, b - 2, 18, 4, INK)
			for j in 5:
				_rect(a - 1 + j * 3, b - 2, 3, 3, K[3])
				_rect(a - 1 + j * 3, b - 2, 2, 2, K[5])
				_line(a - 1 + j * 3, b - 2, a + j * 3, b - 2, K[7])
			_hand(far, false)
		5:
			var a := X - 1
			var b := Y - 7
			for j in 2:
				var phase := (f + j) % 8
				var u := a + (5 if j else -4)
				var v := u + (_r(-3 + 1.6 * SWAY[phase]) if walk else _r(.58 * SWAY[phase]))
				var yb := b + (11 if j else 16) - (1 if walk and f == 1 else 0)
				_line(u, b, v, yb, INK)
				_line(u, b + 1, v, yb - 1, B[6])
				_pix(u, b + 4, K[5])
				_rect(v - 2, yb - 1, 5, 3, INK)
				_rect(v - 1, yb - 2, 3, 5, INK)
				_rect(v - 1, yb - 1, 3, 2, B[3])
				_line(v - 1, yb - 1, v, yb - 1, K[5])
				_pix(v + 1, yb, B[5])
				_pix(v, yb + 1, F[5])
				_pix(v, yb - 3, F[6])
			_poly(INK, a - 6, b - 5, a - 3, b - 2, a + 2, b - 2, a + 6, b - 5, a + 5, b - 1, a + 2, b + 2, a - 3, b + 2, a - 6, b - 1)
			_poly(F[4], a - 6, b - 5, a - 3, b - 2, a + 2, b - 2, a + 6, b - 5, a + 5, b - 1, a + 2, b + 1, a - 2, b + 1, a - 5, b - 1)
			_path(F[6], a - 6, b - 5, a - 3, b - 2, a + 2, b - 2, a + 6, b - 5)
			_path(F[7], a - 5, b - 5, a - 3, b - 3, a + 2, b - 3, a + 5, b - 5)
			_line(a - 2, b, a + 2, b, F[6])
			_rect(a - 1, b + 1, 3, 4, K[3])
			_hand(far, false)


# --- Garments ---

func _garment_front(o: Dictionary) -> void:
	var d: int = o.outfit
	var y: int = o.sy
	var u: int = o.left - [1, 2, 2, 0, 1, 3][d]
	var t: int = o.top
	var e: int = o.chest - 2
	var v: int = y + [5, 4, 5, 3, 7, 5][d]
	if d == 2:
		_poly(A[1], u - 1, v + 2, u + 1, v - 3, t + 4, y, t + 5, y + 5, t + 3, v + 4, u + 2, v + 3)
		_poly(A[4], u - 1, v + 2, u + 2, v - 2, t + 4, y + 1, t + 3, v + 2)
		_path(A[6], u - 1, v + 2, u + 1, v - 1, t + 4, y + 1)
		_line(u, v + 2, t + 3, v + 2, A[5])
		_pix(u, v + 1, A[8])
	if d == 4:
		_poly(A[1], u - 1, v + 4, u - 1, v + 2, t, v - 1, t + 4, y + 1, t + 4, v - 1)
		_poly(A[4], u - 1, v + 3, u + 2, v - 1, t + 3, y + 3, t + 2, v - 1)
		_path(A[7], u - 1, v + 3, t, v - 1, t + 2, v - 2)
	var peak := y - 2 - (1 if d == 1 else 0)
	var nose := e - 3 if d == 3 else e - 1
	var lip := t + floori(o.sw * .49)
	var k := y + 2 if d == 5 else v - 2
	_poly(A[0], u - 1, v + 1, u, y + 1, t + 2, peak, nose, y + 2, lip, k + 1, t - 1, v + 1)
	_poly(A[3], u - 1, v, u, y, t + 2, peak, nose, y + 1, lip, k, t - 1, v)
	_poly(A[5], u - 1, v, t - 1, y, t + 2, peak, nose - 1, y, lip, y + 1, t - 2, y + 2)
	_path(A[6], u - 1, v, t - 1, y, t + 2, peak, nose - 1, y + 1)
	_path(A[7], u - 1, v, u, y + 1, t, peak + 1, t + 2, peak)
	_path(A[5], t - 1, v, lip, k, nose, y + 1)
	if d == 2 or d == 3 or d == 5:
		_path(A[6], u, v, t - 1, v, lip, k)
		if d == 5:
			_path(A[5], t - 1, y + 1, lip, y, nose, y + 1)
		if d == 2:
			_line(t - 1, v - 1, lip - 1, k - 1, A[4])
	if d == 4 or d == 1:
		_path(A[6], u - 1, v, lip, k, nose, y + 1)
	_pix(u, y + 1, A[8])
	_pix(t, peak + 1, A[8])


## A narrow facet of cloth with a shadow below.
func _fold(u: int, v: int, h: int, k: int, i: int, j: int, c := 3) -> void:
	_poly(A[1], u, v + 1, h, k + 1, i, j + 1)
	_poly(A[c], u, v, h, k, i, j)
	_path(A[c + 2], u, v, h, k)
	_line(u, v, i, j, A[c + 1])
	_pix(u, v, A[c + 3])


func _garment_body(o: Dictionary) -> void:
	var d: int = o.outfit
	var x: int = o.x
	var y: int = o.sy
	var q: int = o.bottom
	var m: int = o.waist
	var p: int = o.hip
	var l: int = o.l
	var r: int = o.r
	var sh: int = o.sh
	var chest: int = o.chest
	var top: int = o.top
	var left: int = o.left
	var right: int = o.right
	var hem: int = o.hem
	var back: int = left - [1, 2, 2, 0, 1, 3][d]
	var a := x + _r(o.hw * .32)
	var b := a + _r(o.trail * .45)
	var Z := K if d == 3 else A
	var w: int = x - o.ww
	var stop: int = q - [3, 3, 1, 3, 4, 2][d]
	var edge := r + (2 if d == 2 else 1)
	_poly(A[1], left, y, sh, y - 3, right, y, edge, p, a, p + 2, l, p + 1, w, m)
	_poly(A[3], left, y - 1, chest, y, a, p - 3, b, q - 3, hem, q - 1, l, p - 1, w, m)
	_poly(A[2], chest, y - 1, right, y - 1, edge, p - 1, edge, q - 4, b + 1, stop, a, m)
	_poly(Z[4 if d == 3 else 3], chest, y - 1, right - 1, y, edge - 1, p, edge, q - 5, b + 2, stop)
	_line(right, y + 1, edge, p, A[1])
	_line(b + 2, stop, edge, q - 4, Z[6 if d == 3 else 5])
	match d:
		0:
			_poly(A[2], w, m, a - 1, y + 3, b - 1, q - 4, hem, q + 1, l - 1, p)
			_poly(A[4], w, m + 1, x - 1, y + 5, l, p + 3, hem, q + 1, l - 1, p)
			_path(A[7], l - 1, p, hem, q + 1, hem + 1, q + 1)
			_poly(A[1], hem, q, hem + 2, q - 3, b - 1, q - 7, b - 1, q - 4)
			_path(A[6], hem, q + 1, hem + 2, q - 2, b - 2, q - 6)
			_poly(K[3], hem, q + 1, hem + 2, q - 2, hem + 4, q - 3, hem + 3, q + 3)
			_path(K[6], hem, q + 1, hem + 2, q - 2, hem + 4, q - 3)
			_path(A[5], b - 3, q - 6, a - 3, m - 3, x, m)
			_fold(l - 2, p + 2, a - 2, m + 1, l, p - 3)
			_path(A[4], edge - 1, p - 2, edge - 1, q - 6, b + 2, q - 4)
		1:
			_poly(A[2], l, p - 4, b, p - 5, b, stop, hem, q, hem - 2, q - 2)
			_poly(A[4], hem - 2, q - 2, l, p - 5, a - 1, m - 1, b - 2, q - 4, l + 1, q - 4)
			_path(A[7], hem - 2, q - 2, l, q - 4, b - 2, q - 4)
			_line(l + 1, q - 5, a - 3, m - 1, A[3])
			_line(l + 1, q - 5, x - 1, p - 2, A[5])
			_fold(hem - 2, p, a - 2, m - 2, w, m - 1, 4)
			_fold(w - 2, m, a - 2, y + 4, w, y + 4, 3)
			_path(A[5], right, m + 1, r + 2, q - 2, b + 2, p)
		2:
			_poly(A[2], l - 2, m + 1, a - 2, y + 5, b, q, l - 2, q - 2)
			_poly(A[4], l - 2, m + 1, a - 3, m - 2, a - 3, p - 1, l - 3, p + 2)
			_path(A[6], l - 3, p + 2, a - 3, p - 1, a - 3, m - 3)
			_poly(A[4], l - 2, p + 4, a - 3, p, a - 3, q - 1, l - 3, q - 2)
			_line(l - 2, p + 4, l - 3, q - 2, A[7])
			_path(A[5], l - 3, q - 2, x - 3, q - 2, a - 3, q - 1)
			_line(x - 3, p + 3, x - 3, q - 3, A[3])
			_line(l - 1, p + 4, l + 2, p + 3, A[5])
			_line(a - 4, p + 1, a - 4, q - 2, A[3])
			_poly(A[2], b + 1, p - 1, r + 1, p, r + 1, q - 2, b + 1, q)
			_path(A[5], r + 1, p, r + 1, q - 2, b + 1, q)
			_path(K[4], edge - 1, p - 2, b + 2, p - 1, b + 2, m + 2)
			_fold(l - 2, p - 2, a - 2, m - 3, w, m)
		3:
			_poly(A[2], w, m - 1, a, p - 6, b, q, l - 1, q - 2, hem, p + 6)
			for j in range(l + 1, a - 2, 3):
				_line(j - 1, p + 4, j - 2, q - 2, A[4])
			_poly(A[5], w, m + 1, a - 2, m - 2, b - 1, q - 5, l - 1, q - 3, hem, p + 6)
			_poly(A[2], w, m - 3, a - 2, m - 2, x - 2, p, l, p + 4, hem, p + 3)
			_path(A[7], w, m - 1, hem, p + 3, l, p + 4, x - 2, p, a - 2, m - 2)
			_line(hem, p + 4, l - 1, q - 3, A[6])
			_line(l - 1, q - 3, b - 2, q - 5, A[7])
			_poly(K[4], chest, y + 2, right, m, edge, p + 4, b + 2, q - 2)
			_poly(K[6], chest + 2, m - 1, r - 2, p + 5, b + 2, q - 3)
			_path(K[7], b + 2, q - 2, edge, p + 4, edge, p)
		4:
			_poly(A[2], w, m, a - 1, m - 2, b, q - 3, hem, q, l - 1, p)
			_poly(F[2], hem - 1, q - 3, l, p + 1, l + 3, p, l + 1, q - 1)
			_line(hem - 1, q - 3, l, p + 1, F[4])
			_fold(hem, q - 3, b - 1, q - 6, a - 3, p - 3)
			_fold(hem - 1, q - 6, a - 2, p - 3, w, m + 1, 4)
			_fold(hem - 1, p, a - 2, m - 4, w, m - 2, 3)
			_fold(w - 2, m, a - 1, y + 3, w, y + 2, 4)
			_path(K[4], edge, q - 5, b + 2, q - 4, b + 2, p)
		5:
			_poly(A[2], w, m, a - 1, m - 2, b, q - 1, l - 1, q, hem, q - 4)
			for i in range(l, a - 3, 4):
				_line(i, p, i - 1, q - 2, A[3])
			_path(A[5], l - 1, q, b - 1, q - 1, b - 1, p + 1)
			_poly(A[3], w, m - 1, a - 2, y + 3, a - 2, p - 1, hem, q - 5, l - 2, p)
			_poly(A[1], l, p + 1, a - 2, m - 3, a - 2, m, l, p + 4)
			_path(A[6], hem, q - 5, l - 1, p + 3, a - 2, m)
			_path(A[4], hem, q - 5, a - 2, p - 1, a - 2, m + 2)
			_path(A[4], l, p, w, m, x, m - 4)
			_line(x, m - 2, a - 3, m - 3, A[5])
			_line(l - 2, p, hem, q - 5, A[5])
			_path(A[5], edge, p + 2, b + 2, p - 1, b + 2, m)
			_line(r, q - 4, r - 1, p + 3, A[4])
	# The raised fold at the back catches the last strip of daylight.
	var crest: int = y - [6, 4, 5, 4, 5, 7][d]
	_poly(A[1], back, y + 1, top - 1, crest, sh, crest + 2, right - 1, y - 4, right + 1, y + 3, chest, y + 5)
	_poly(A[4], back, y, top - 1, crest, top + 3, crest + 1, chest, y + 1, top + 2, y + 3)
	_path(A[6], back, y, top - 1, crest, top + 3, crest + 1, chest, y + 1)
	_path(A[7], back, y - 1, top - 1, crest, top + 1, crest + 1)
	_path(Z[7 if d == 3 else 5], chest + 1, y + 2, right - 1, y - 3, right + 1, y + 2)
	if d == 5:
		_path(A[5], top, y - 2, top, y - 4, sh, crest + 1)
	if d == 2:
		_path(A[7], top, y - 2, sh, y - 4, chest, y - 1)
	# The void in the clothing. Its edges close a little at the waist.
	for j in range(y - 2, stop + 1):
		var c := _r(chest + float((a - chest) * (j - y)) / (m - y) if j <= m else a + float((b - a) * (j - m)) / (stop - m))
		var wid := 1 if j == stop or j < y else (3 if j < m - 2 or (j >= p and d != 1) else 2)
		var i := c - (1 if wid == 3 else 0)
		_rect(i, j, wid, 1, VOID)
		_pix(i - 1, j, F[6] if j <= y + 2 or j == p else (F[5] if j < m else (F[4] if j <= p else K[3])))
		_pix(i + wid, j, F[5] if j <= y + 3 else (F[3] if j < m else (F[2] if j <= p else K[2])))
