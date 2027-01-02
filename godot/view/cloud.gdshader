shader_type canvas_item;
// Clouds take the colours of the hour from top to bottom. The colours come multiplied by their strength.
render_mode unshaded;

uniform vec4 stops[4];
uniform float last = 3.0;      // the number of the last stop

void fragment() {
	float f = clamp(UV.y, 0.0, 1.0) * last;
	int i = int(min(floor(f), last - 1.0));
	vec4 t = mix(stops[i], stops[i + 1], f - float(i));
	COLOR.rgb = COLOR.rgb * (1.0 - t.a) + t.rgb;
}
