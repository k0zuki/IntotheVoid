extends SceneTree
## The game's half of compare_sprites.cjs.

func _init() -> void:
	var dir := OS.get_cmdline_user_args()[0]
	var out := FileAccess.open(dir + "/pixels.bin", FileAccess.WRITE)
	for who: Dictionary in Numbers.whole(JSON.parse_string(FileAccess.get_file_as_string(dir + "/people.json"))):
		var img := AkhuSprite.new().frame(who, who.walk == 1, who.frame)
		for y in 64:
			for x in 64:
				var c := img.get_pixel(x, y)
				out.store_32(0 if c.a == 0 else (c.to_rgba32() >> 8) + 1)
	out.close()
	quit()
