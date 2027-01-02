shader_type canvas_item;
// Colours the painted sky for an hour of the day, the way ChatGPT's lighting study does:
// the brightness of each point picks a colour, one ramp for the sky and one for the land.
// Hours that are mixed are mixed in the ramps, which gives the same as mixing two pictures.
render_mode unshaded;

uniform sampler2D ramps : filter_linear, repeat_disable;  // upper half the sky, lower half the land
uniform float original = 1.0;       // how much of the painting as it is ("Last light")
uniform float highlight = 0.0;
uniform float ice = 0.0;
uniform vec4 veil_box[6];
uniform vec4 veil_color[6];
uniform sampler2D stars : filter_nearest, repeat_enable;
uniform float star_weight = 0.0;

varying vec2 place;

void vertex() {
	place = VERTEX;
}

// Beyond the painting, its outer strip goes to and fro, without the two ruins in it.
float along(float x) {
	const float strip = 500.0;
	const float east = 1600.0;
	if (x < 0.0) {
		float t = mod(-x, strip * 2.0);
		return t < strip ? t : strip * 2.0 - t;
	}
	if (x > 2424.0) {
		float t = mod(x - 2424.0, east * 2.0);
		return 2424.0 - (t < east ? t : east * 2.0 - t);
	}
	return x;
}

void fragment() {
	float y = place.y;
	vec3 src = texture(TEXTURE, vec2(along(place.x + 197.0) / 2424.0, clamp((y + 34.0) / 808.0, 0.001, 0.999))).rgb;
	float z = dot(src, vec3(0.43, 0.46, 0.11));
	float height = smoothstep(195.0, 440.0, y);
	float base = smoothstep(395.0, 540.0, y);
	float terrain = max(max(base, smoothstep(155.0, 295.0, y) * smoothstep(0.0, 27.0, y * 0.46 + 12.0 - z * 255.0)), height * 0.72);
	float u = (z * 255.0 + 0.5) / 256.0;
	vec3 col = mix(texture(ramps, vec2(u, 0.25)).rgb, texture(ramps, vec2(u, 0.75)).rgb, terrain);
	vec3 s = src * 255.0;
	col += highlight * clamp((s.r - s.g - 41.0) / 44.0, 0.0, 1.0) * terrain * vec3(37.0, 17.0, -6.0) / 255.0;
	col += ice * max(0.0, s.g - s.r + 7.0) * 0.6 * max(0.0, 1.0 - y / 244.0) * vec3(0.12, 0.83, 1.55) / 255.0;
	col = clamp(col + src * original, 0.0, 1.0);
	for (int i = 0; i < 6; i++) {
		float r = length((place - veil_box[i].xy) / max(veil_box[i].zw, vec2(1.0)));
		float a = r < 0.2 ? mix(1.0, 0.72, r / 0.2) : r < 0.53 ? mix(0.72, 0.28, (r - 0.2) / 0.33) : mix(0.28, 0.0, min((r - 0.53) / 0.47, 1.0));
		vec3 v = veil_color[i].rgb * a * veil_color[i].a;
		col = 1.0 - (1.0 - col) * (1.0 - v);
	}
	if (star_weight > 0.0 && y > 0.0 && y < 276.0) {
		vec4 t = texture(stars, vec2(place.x / 1672.0, y / 276.0));
		col = mix(col, t.rgb, t.a * star_weight);
	}
	COLOR = vec4(col, 1.0);
}
