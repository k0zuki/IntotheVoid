class_name Painter
extends Node2D
## A node that paints through a function.

var paint: Callable


func _init(p: Callable) -> void:
	paint = p


func _draw() -> void:
	paint.call(self)
