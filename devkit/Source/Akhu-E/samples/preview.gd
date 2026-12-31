extends Control

const GOLD := Color("eab977")
const IVORY := Color("ffedcf")
const RULE := Color("574035")
const DUST := Color("c2b6b1")
const HEADERS := ["THE DELEGATION", "NEW COMBINATIONS"]
var people: Array[AnimatedSprite2D] = []
var walking := false

func _ready() -> void:
    get_window().min_size = Vector2i(640, 450)
    var lineup: Array = JSON.parse_string(FileAccess.get_file_as_string("res://selections.json"))
    for entry in lineup:
        var actor := AnimatedSprite2D.new()
        actor.name = entry.name
        actor.sprite_frames = load("res://%s/Akhu.tres" % entry.name)
        actor.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
        add_child(actor)
        people.append(actor)
        actor.play(&"idle")
    resized.connect(_arrange)
    _arrange()

func _arrange() -> void:
    # Fit the 64-pixel cells without fractional display scales.
    var width := size.x - 72.0
    var pitch := (size.y - 126.0) / 2.0
    var zoom := maxf(1, floorf(minf(width / 5.0, pitch - 77.0) / 64.0))
    for i in people.size():
        var actor := people[i]
        actor.scale = Vector2.ONE * zoom
        var row := floorf(i / 5.0)
        actor.position = Vector2(36 + width * ((i % 5) + 0.5) / 5.0, 76 + pitch * (row + 0.5)).round()
    queue_redraw()

func _input(event: InputEvent) -> void:
    var clicked: bool = event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT
    if clicked or event.is_action_pressed("ui_accept"):
        walking = not walking
        for actor in people:
            actor.play(&"walk" if walking else &"idle")
        queue_redraw()
    elif event.is_action_pressed("ui_left") or event.is_action_pressed("ui_right"):
        for actor in people:
            actor.flip_h = event.is_action_pressed("ui_left")

func _label(words: String, x: float, y: float, px: int, color: Color) -> void:
    var font := get_theme_default_font()
    var width := font.get_string_size(words, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x
    draw_string(font, Vector2(x - width / 2.0, y).round(), words, HORIZONTAL_ALIGNMENT_LEFT, -1, px, color)

func _draw() -> void:
    var mid := size.x * 0.5
    var pitch := (size.y - 126.0) / 2.0
    _label("INTO THE VOID    /    THE AKHU", mid, 38, 21, IVORY)
    for row in 2:
        var y := roundf(72 + pitch * row)
        draw_line(Vector2(36, y), Vector2(mid - 105, y), RULE)
        draw_line(Vector2(mid + 105, y), Vector2(size.x - 36, y), RULE)
        _label(HEADERS[row], mid, y + 5, 14, GOLD)
    for actor in people:
        var foot := actor.position + Vector2(0, 29 * actor.scale.y)
        draw_set_transform(foot, 0.0, Vector2(1, 0.09))
        draw_circle(Vector2.ZERO, 21 * actor.scale.x, Color("09070e"))
        draw_set_transform(Vector2.ZERO)
        _label(actor.name, foot.x, foot.y + 24, 17, IVORY)
    draw_line(Vector2(36, size.y - 54), Vector2(size.x - 36, size.y - 54), RULE)
    var verb := "idle" if walking else "walk"
    _label("Space or click to %s      ·      Left and right arrows to turn" % verb, mid, size.y - 21, 14, DUST)
