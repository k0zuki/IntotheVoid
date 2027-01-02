shader_type canvas_item;
// Gives the masonry the light of the hour. Lit openings and gilt edges keep their own warm light.
render_mode unshaded;

uniform vec3 times = vec3(1.0);
uniform vec3 plus = vec3(0.0);
uniform float side = 0.0;      // where low sun comes from: -1 west, 1 east
uniform float glows = 1.0;     // 0 for what nobody lights
uniform float lamps = 1.0;     // 0 where nobody lives: lit windows go dark
uniform vec2 slit = vec2(-1.0);  // the part of the gate that is light, in texture widths
varying float east;

void vertex() {
	east = clamp((MODEL_MATRIX * vec4(VERTEX, 0.0, 1.0)).x / 1672.0, 0.0, 1.0);
}

void fragment() {
	vec3 c = COLOR.rgb * 255.0;
	float peak = max(max(c.r, c.g), c.b);
	float warm = clamp((c.r - c.b - 18.0) / 66.0, 0.0, 1.0) * clamp((c.r - 107.0) / 88.0, 0.0, 1.0);
	float emit = max(warm, clamp((peak - 205.0) / 46.0, 0.0, 1.0)) * glows;
	if (UV.x > slit.x && UV.x < slit.y) {
		emit = 1.0;
	}
	float rim = abs(side) * (clamp((peak - 53.0) / 88.0, 0.0, 1.0) * 13.0 + 2.0) * (side < 0.0 ? 1.0 - east : east);
	c = mix(c, vec3(dot(c, vec3(0.3, 0.5, 0.2))) * vec3(0.3, 0.27, 0.32), warm * (1.0 - lamps));
	vec3 lit = c * times + plus + rim * vec3(1.0, 0.62, 0.23);
	COLOR.rgb = mix(lit, c, emit) / 255.0;
}
