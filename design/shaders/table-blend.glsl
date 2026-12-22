/** @resolution */
uniform vec2 u_resolution;
/** @label Image */
uniform sampler2D u_image;
/**
 * @label Page colour
 * @color
 * @default #EEF2EC
 */
uniform vec3 u_page;
/**
 * @label Photo surface
 * @color
 * @default #D6DFD7
 */
uniform vec3 u_surface;
/**
 * @label From top
 * @default 0
 * @range 0, 1
 */
uniform float u_top;
/**
 * @label Clear until
 * @default 0.27
 * @range 0, 1
 */
uniform float u_clear;
/**
 * @label Solid from
 * @default 0.48
 * @range 0, 1
 */
uniform float u_solid;
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec3 src = texture2D(u_image, uv).rgb;
  float t = mix(uv.x, 1.0 - uv.y, u_top);
  vec3 lifted = min(src * u_page / u_surface, vec3(1.0));
  float d = dot(u_surface - src, vec3(0.299, 0.587, 0.114));
  float warm = (src.r - src.b) - (u_surface.r - u_surface.b);
  float bean = max(smoothstep(0.03, 0.14, d), smoothstep(0.03, 0.08, warm));
  float solid = smoothstep(u_solid - 0.08, u_solid, t);
  float m = max(bean, solid) * smoothstep(u_clear - 0.015, u_clear, t);
  vec3 photo = mix(lifted, src, solid * 0.6);
  gl_FragColor = vec4(mix(u_page, photo, m), 1.0);
}
