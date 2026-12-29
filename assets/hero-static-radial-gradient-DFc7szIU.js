import{et as e,st as l,tn as o,wt as c}from"./index-CUZ6ZT8g.js";import{a,i,n}from"./shader-utils-B8dvGrII.js";import{n as s,r,t}from"./shader-P2qyrORY.js";import{t as u}from"./create-shader-hero-2jzsmVVe.js";var d={maxColorCount:10},f=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${d.maxColorCount}];
uniform float u_colorsCount;

uniform float u_radius;
uniform float u_focalDistance;
uniform float u_focalAngle;
uniform float u_falloff;
uniform float u_mixing;
uniform float u_distortion;
uniform float u_distortionShift;
uniform float u_distortionFreq;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${n}
${a}
${i}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

float blendCurve(float mLinear, float width, float aa, float quadBlend) {
  float t = clamp((mLinear - (0.5 - width - aa)) / (2. * width + 2. * aa), 0., 1.);
  float p = 2. - quadBlend;
  float m = t < 0.5
    ? 0.5 * pow(2. * t, p)
    : 1. - 0.5 * pow(2. * (1. - t), p);
  return mix(m, m * m, 0.5 * quadBlend);
}

void main() {
  vec2 uv = 2. * v_objectUV;
  vec2 grainUV = uv * 1000.;

  vec2 center = vec2(0.);
  float angleRad = -radians(u_focalAngle + 90.);
  vec2 focalPoint = vec2(cos(angleRad), sin(angleRad)) * u_focalDistance;
  float radius = u_radius;

  vec2 c_to_uv = uv - center;
  vec2 f_to_uv = uv - focalPoint;
  vec2 f_to_c = center - focalPoint;
  float r = length(c_to_uv);

  float fragAngle = atan(c_to_uv.y, c_to_uv.x);
  float angleDiff = fract((fragAngle - angleRad + PI) / TWO_PI) * TWO_PI - PI;

  float halfAngle = acos(clamp(radius / max(u_focalDistance, 1e-4), 0.0, 1.0));
  float e0 = 0.6 * PI, e1 = halfAngle;
  float lo = min(e0, e1), hi = max(e0, e1);
  float s  = smoothstep(lo, hi, abs(angleDiff));
  float isInSector = (e1 >= e0) ? (1.0 - s) : s;

  float a = dot(f_to_uv, f_to_uv);
  float b = -2.0 * dot(f_to_uv, f_to_c);
  float c = dot(f_to_c, f_to_c) - radius * radius;

  float discriminant = b * b - 4.0 * a * c;
  float t = 1.0;

  if (discriminant >= 0.0) {
    float sqrtD = sqrt(discriminant);
    float div = max(1e-4, 2.0 * a);
    float t0 = (-b - sqrtD) / div;
    float t1 = (-b + sqrtD) / div;
    t = max(t0, t1);
    if (t < 0.0) t = 0.0;
  }

  float dist = length(f_to_uv);
  float normalized = dist / max(1e-4, length(f_to_uv * t));
  float shape = clamp(normalized, 0.0, 1.0);

  float falloffMapped = mix(.2 + .8 * max(0., u_falloff + 1.), mix(1., 15., u_falloff * u_falloff), step(.0, u_falloff));

  float falloffExp = mix(falloffMapped, 1., shape);
  shape = pow(shape, falloffExp);
  shape = 1. - clamp(shape, 0., 1.);


  float outerMask = .002;
  float outer = 1.0 - smoothstep(radius - outerMask, radius + outerMask, r);
  outer = mix(outer, 1., isInSector);

  shape = mix(0., shape, outer);
  shape *= 1. - smoothstep(radius - .01, radius, r);

  float angle = atan(f_to_uv.y, f_to_uv.x);
  shape -= pow(u_distortion, 2.) * shape * pow(abs(sin(PI * clamp(length(f_to_uv) - 0.2 + u_distortionShift, 0.0, 1.0))), 4.0) * (sin(u_distortionFreq * angle) + cos(floor(0.65 * u_distortionFreq) * angle));

  float mixerGrain = 0.;
  if (u_grainMixer > 0.) {
    mixerGrain = .4 * u_grainMixer * (noise(grainUV, vec2(0.)) - .5);
  }

  float mixer = shape * u_colorsCount + mixerGrain;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float outerShape = 0.;
  float quadBlend = clamp((u_mixing - 0.5) * 2., 0., 1.);
  float edgeWidth = clamp(u_mixing, 0., .5);
  float colorWidth = edgeWidth + max(u_mixing - 1., 0.);
  for (int i = 1; i < ${d.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float mLinear = clamp(mixer - float(i - 1), 0.0, 1.0);

    float aa = fwidth(mLinear);
    float m = blendCurve(mLinear, colorWidth, aa, quadBlend);

    if (i == 1) {
      outerShape = blendCurve(mLinear, edgeWidth, aa, quadBlend);
    }

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = (u_grainOverlay <= 1. ? u_grainOverlay : sqrt(u_grainOverlay)) * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, min(1., .35 * grainOverlayStrength));

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,{Hero:p,useHero:m,Root:h,Container:g,Content:_,Heading:v,Description:y,Actions:b,CTA:x,Badges:S,Visual:C,MobileVisual:w}=u({name:`HeroStaticRadialGradient`,slug:`hero-static-radial-gradient`,desktop:{width:1280,height:720,colors:[`#ed40b3`,`#adfa1e`,`#6ef7cc`],colorBack:`#ffffff00`,radius:.98,focalDistance:0,focalAngle:0,falloff:.9,mixing:.7,distortion:0,distortionShift:0,distortionFreq:12,grainMixer:1,grainOverlay:.5},mobile:{colors:[`#ed40b3`,`#adfa1e`,`#6ef7cc`],colorBack:`#ffffff00`,radius:.98,focalDistance:0,focalAngle:0,falloff:.9,mixing:.7,distortion:0,distortionShift:0,distortionFreq:12,grainMixer:1,grainOverlay:.5,style:{height:`100%`,width:`100%`}},fragment:f,fallback:`radial-gradient(#ed40b3,#adfa1e,#6ef7cc)`,uniforms:e=>({...r(e),u_colorBack:s(e.colorBack??`#ffffff00`),...t(e.colors??[],d.maxColorCount),u_radius:e.radius??.98,u_focalDistance:e.focalDistance??0,u_focalAngle:e.focalAngle??0,u_falloff:e.falloff??.9,u_mixing:e.mixing??.7,u_distortion:e.distortion??0,u_distortionShift:e.distortionShift??0,u_distortionFreq:e.distortionFreq??12,u_grainMixer:e.grainMixer??1,u_grainOverlay:e.grainOverlay??.5})}),T=l({__name:`hero-static-radial-gradient`,setup(l){return(l,a)=>(c(),e(o(p),{title:`Soft gradients.`,subtitle:`Fine grain.`,description:`Blend a vivid palette with a touch of grain. A static composition for interfaces that need room to breathe.`,"desktop-shader-props":{grainOverlay:.32,radius:.9},"tech-stack":[{name:`Vue`,version:`3`},{name:`WebGL`,version:`2`}],"cta-props":{label:`Explore effects`,href:`#/bg-image-texture`,target:`_self`}}))}});export{T as default};