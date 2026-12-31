extends Node2D
## Independent art groups. Number keys toggle each one. Space hides the street's tenants.
const ORDER := ["Glasshouse", "Orchard", "Foundry", "Watch", "Archive", "Infirmary"]
@onready var districts: Node2D = $Districts

func _unhandled_key_input(event: InputEvent) -> void:
    if event is InputEventKey and event.pressed and not event.echo:
        if event.keycode == KEY_SPACE:
            districts.visible = not districts.visible
        elif event.keycode >= KEY_1 and event.keycode <= KEY_6:
            var piece := districts.get_node(ORDER[event.keycode - KEY_1]) as Node2D
            districts.show()
            piece.visible = not piece.visible
