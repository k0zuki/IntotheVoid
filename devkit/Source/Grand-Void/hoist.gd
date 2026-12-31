extends Node2D

## Space dispatches the cage from a landing. A toggles automatic departures.
@export var automatic := true
@export_range(0.5, 12.0, 0.1) var travel_seconds := 3.6
@export_range(0.0, 10.0, 0.1) var dwell_seconds := 2.0

const RADIUS := 85.0
const TRAVEL := 360.0
const ROPE := Color("#281c22")
const BRAID := Color("#a67437")
const LIGHT := Color("#f9c565")

@onready var cage: Sprite2D = $Cage
@onready var weight: Sprite2D = $Counterweight
@onready var wheel: Sprite2D = $Wheel
@onready var cage_low := cage.position.y
@onready var weight_high := weight.position.y

var at_top := false
var moving := false
var elapsed := 0.0

func _unhandled_key_input(event: InputEvent) -> void:
    if event is InputEventKey and event.pressed and not event.echo:
        if event.keycode == KEY_A:
            automatic = not automatic
        elif event.keycode == KEY_SPACE and not moving:
            depart()

func depart() -> void:
    if moving:
        return
    moving = true
    elapsed = 0.0

func _process(delta: float) -> void:
    elapsed += delta
    if not moving:
        if automatic and elapsed >= dwell_seconds:
            depart()
        return
    # A single change in rope length drives both loads and the pulley.
    var t := clampf(elapsed / travel_seconds, 0.0, 1.0)
    var rise := TRAVEL * (0.5 - 0.5 * cos(PI * t))
    if at_top:
        rise = TRAVEL - rise
    cage.position.y = cage_low - rise
    weight.position.y = weight_high + rise
    wheel.rotation = rise / RADIUS
    if t >= 1.0:
        moving = false
        at_top = not at_top
        elapsed = 0.0
    queue_redraw()

func _draw() -> void:
    if not is_node_ready():
        return
    _cable(cage.position - Vector2(0, 181))
    _cable(weight.position)
    for dx in [-26, 26]:
        var lug := weight.position + Vector2(dx, 38)
        draw_line(weight.position, lug, ROPE, 7.0)
        draw_line(weight.position, lug, BRAID, 3.0)
    draw_circle(weight.position, 6, ROPE)
    draw_circle(weight.position, 4, LIGHT)
    draw_arc(Vector2.ZERO, RADIUS, PI, TAU, 48, ROPE, 7.0)
    draw_arc(Vector2.ZERO, RADIUS, PI, TAU, 48, BRAID, 3.0)

func _cable(end: Vector2) -> void:
    var start := Vector2(end.x, 0)
    draw_line(start, end, ROPE, 8.0)
    draw_line(start, end, BRAID, 4.0)
    var twist := end
    while twist.y > 4:
        draw_line(twist - Vector2(2, 0), twist + Vector2(2, -3), LIGHT, 1.5)
        twist.y -= 9.0
