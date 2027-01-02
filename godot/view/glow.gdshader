shader_type canvas_item;
// Light around the gate. Adds up like light and does not burn out on a bright sky.
render_mode unshaded, blend_premul_alpha;

void fragment() {
	float r = length(UV * 2.0 - 1.0);
	vec4 a = vec4(1.0, 0.98, 0.91, 1.0);
	vec4 b = vec4(1.0, 0.827, 0.573, 0.74);
	vec4 c = vec4(1.0, 0.6, 0.365, 0.29);
	vec4 t = r < 0.21 ? mix(a, b, r / 0.21) : r < 0.6 ? mix(b, c, (r - 0.21) / 0.39) : mix(c, vec4(0.98, 0.5, 0.21, 0.0), min((r - 0.6) / 0.4, 1.0));
	vec3 light = t.rgb * t.a * COLOR.a;
	COLOR = vec4(light, dot(light, vec3(0.34, 0.4, 0.26)));
}
