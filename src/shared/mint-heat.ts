import { heatmapMeta } from '@paper-design/shaders'

// Paper's heatmap texture encodes the outline (R), halo (G), and inset (B).
// Keep a luminous core on this wide ribbon, even at frame zero with motion off.
export const mintHeat = `#version 300 es
precision highp float;
in mediump vec2 v_imageUV;
out vec4 fragColor;
uniform sampler2D u_image;
uniform vec4 u_colorBack;
uniform vec4 u_colors[${heatmapMeta.maxColorCount}];
uniform float u_colorsCount, u_time, u_angle, u_noise;
uniform float u_innerGlow, u_outerGlow, u_contour;

vec4 palette(float value) {
  float index = clamp(value, 0., 1.) * (u_colorsCount - 1.);
  int i = int(index);
  return mix(u_colors[i], u_colors[min(i+1, int(u_colorsCount)-1)], fract(index));
}

void main() {
  // Reverse the 3/8 margin added to each side by toProcessedHeatmap.
  vec2 uv = v_imageUV - .5;
  vec3 fields = 1. - texture(u_image, .5 + uv / 1.75).rgb;
  float theta = radians(u_angle + 30.);
  float flow = dot(uv, vec2(cos(theta), sin(theta)));
  float wave = .5 + .5 * sin(flow * 15. - 2. * u_time + 3. * fields.g);
  float ridge = smoothstep(.06,.6,fields.g);
  float core = pow(fields.b, 2. + u_contour * 4.);
  float light = .19 + u_innerGlow * (.35 + core * (.31 + .85 * wave));
  float haze = ridge * (.63 + .22 * wave) * u_outerGlow;
  float rim = smoothstep(0., .95, 4. * fields.r * (1. - fields.r));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(19.17, 71.53))) * 1783.) - .5;
  float value = mix(haze, light, fields.r) + .35 * rim + grain * u_noise * .24;
  vec4 paint = palette(value);
  float alpha = paint.a * max(fields.r, smoothstep(0., .16, haze));
  fragColor = vec4(paint.rgb * alpha, alpha) +
    (1. - alpha) * vec4(u_colorBack.rgb * u_colorBack.a, u_colorBack.a);
}`
