import{et as e,st as a,tn as i,wt as s}from"./index-BNXF5ORj.js";import{n,t}from"./shader-utils-B8dvGrII.js";import{n as o,r,t as c}from"./shader-C3ysAIXm.js";import{t as l}from"./create-shader-hero-UXG8eDN-.js";var u={maxColorCount:7},d=`#version 300 es
precision lowp float;

uniform float u_time;
uniform mediump float u_scale;

uniform vec4 u_colors[${u.maxColorCount}];
uniform float u_colorsCount;
uniform vec4 u_colorBack;
uniform float u_density;
uniform float u_angle1;
uniform float u_angle2;
uniform float u_length;
uniform bool u_edges;
uniform float u_blur;
uniform float u_fadeIn;
uniform float u_fadeOut;
uniform float u_gradient;

in vec2 v_objectUV;

out vec4 fragColor;

${n}

const float zLimit = .5;

vec3 getPanel(float angle, vec2 uv, vec2 uvPx, float invLength, float aa) {
  float sinA = sin(angle);
  float cosA = cos(angle);

  float denom = sinA - uv.y * cosA;
  if (abs(denom) < 1e-4) return vec3(0.);

  float z = uv.y / denom;

  if (z <= 0. || z > zLimit) return vec3(0.);

  float zRatio = z / zLimit;
  float panelMap = 1. - zRatio;
  float x = uv.x * (cosA * z + 1.) * invLength;

  float zOffset = zRatio - .5;
  float left = -.5 + zOffset * u_angle1;
  float right = .5 - zOffset * u_angle2;
  float invDenom = 1. / denom;
  float dzRatio = sinA * invDenom * invDenom / zLimit;
  float dxdx = (cosA * z + 1.) * invLength;
  float dxdy = uv.x * cosA * dzRatio * zLimit * invLength;
  float aaLeft = max(aa, dot(abs(vec2(dxdx, dxdy - u_angle1 * dzRatio)), uvPx));
  float aaRight = max(aa, dot(abs(vec2(dxdx, dxdy + u_angle2 * dzRatio)), uvPx));
  float blur = 2. * panelMap * u_blur;
  float blurLeft = aaLeft + blur;
  float blurRight = aaRight + blur;

  float leftEdge1 = left - blurLeft;
  float leftEdge2 = left + .25 * blurLeft;
  float rightEdge1 = right - .25 * blurRight;
  float rightEdge2 = right + blurRight;

  float panel = smoothstep(leftEdge1, leftEdge2, x) * (1.0 - smoothstep(rightEdge1, rightEdge2, x));
  float mapPx = abs(dzRatio) * uvPx.y;
  panel *= mix(0., panel, smoothstep(0., max(.01 / u_scale, mapPx), panelMap));

  float midScreen = abs(sinA);
  if (u_edges == true) {
    panelMap = mix(.99, panelMap, panel * clamp(panelMap / max(.15 * (1. - pow(midScreen, .1)), 1e-4), 0.0, 1.0));
  } else if (midScreen < .07) {
    panel *= midScreen / .07;
  }

  return vec3(panel, panelMap, mapPx);
}

vec4 blendColor(vec4 colorA, float panelMask, float panelMap, float mapPx) {
  float fade = 1. - smoothstep(min(.97 - .97 * u_fadeIn, 1. - mapPx), 1., panelMap);

  fade *= smoothstep(-.2 * (1. - u_fadeOut), u_fadeOut, panelMap);

  vec3 blendedRGB = mix(vec3(0.), colorA.rgb, fade);
  float blendedAlpha = mix(0., colorA.a, fade);

  return vec4(blendedRGB, blendedAlpha) * panelMask;
}

void main() {
  vec2 uv = v_objectUV;
  uv *= 1.25;

  float t = .02 * u_time;
  t = fract(t);
  bool reverseTime = (t < 0.5);

  vec3 color = vec3(0.);
  float opacity = 0.;

  float aa = .005 / u_scale;
  vec2 uvPx = fwidth(uv);
  int colorsCount = int(u_colorsCount);

  vec4 premultipliedColors[${u.maxColorCount}];
  for (int i = 0; i < ${u.maxColorCount}; i++) {
    if (i >= colorsCount) break;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    premultipliedColors[i] = c;
  }

  float invLength = 1.5 / max(u_length, .001);

  float totalColorWeight = 0.;
  int panelsNumber = 12;

  float densityNormalizer = 1.;
  if (colorsCount == 4) {
    panelsNumber = 16;
    densityNormalizer = 1.34;
  } else if (colorsCount == 5) {
    panelsNumber = 20;
    densityNormalizer = 1.67;
  } else if (colorsCount == 7) {
    panelsNumber = 14;
    densityNormalizer = 1.17;
  }

  float fPanelsNumber = float(panelsNumber);

  float totalPanelsShape = 0.;
  float panelGrad = 1. - clamp(u_gradient, 0., 1.);

  for (int set = 0; set < 2; set++) {
    bool isForward = (set == 0 && !reverseTime) || (set == 1 && reverseTime);
    if (!isForward) continue;

    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 1) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(t + offset);
      float angleNorm = densityFract / u_density;
      if (densityFract >= .5 || angleNorm >= .3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((.3 - angleNorm) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      vec3 panel = getPanel(angleNorm * TWO_PI + PI, uv, uvPx, invLength, aa);
      if (panel[0] <= .001) continue;
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      float panelMap = panel[1];

      int colorIdx = idx % colorsCount;
      int nextColorIdx = (idx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap, panel[2]);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }


    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 0) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(-t + offset);
      float angleNorm = -densityFract / u_density;
      if (densityFract >= .5 || angleNorm < -.3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((angleNorm + .3) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      vec3 panel = getPanel(angleNorm * TWO_PI + PI, uv, uvPx, invLength, aa);
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      if (panelMask <= .001) continue;
      float panelMap = panel[1];

      int colorIdx = (colorsCount - (idx % colorsCount)) % colorsCount;
      if (colorIdx < 0) colorIdx += colorsCount;
      int nextColorIdx = (colorIdx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap, panel[2]);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }
  }

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  ${t}

  fragColor = vec4(color, opacity);
}
`,{Hero:f,useHero:p,Root:m,Container:h,Content:g,Heading:_,Description:v,Actions:y,CTA:b,Badges:x,Visual:S,MobileVisual:C}=l({name:`HeroColorPanels`,slug:`hero-color-panel`,desktop:{width:1280,height:720,colors:[`#ed40b3`,`#6ef7cc`,`#adfa1e`,`#b054de`],colorBack:`#ffffff00`,density:5.03,angle1:.68,angle2:.28,length:1.13,edges:!0,blur:.25,fadeIn:.85,fadeOut:.3,gradient:.56,speed:4,scale:.96,rotation:180},mobile:{colors:[`#ed40b3`,`#6ef7cc`,`#adfa1e`,`#b054de`],colorBack:`#ffffff00`,density:5.03,angle1:.68,angle2:.28,length:1.13,edges:!0,blur:.25,fadeIn:.85,fadeOut:.3,gradient:.56,speed:4,scale:.96,rotation:180,style:{height:`100%`,width:`100%`}},fragment:d,fallback:`conic-gradient(#ed40b3,#6ef7cc,#adfa1e,#b054de,#ed40b3)`,uniforms:e=>({...r(e),u_colorBack:o(e.colorBack??`#ffffff00`),...c(e.colors??[],u.maxColorCount),u_angle1:e.angle1??.68,u_angle2:e.angle2??.28,u_length:e.length??1.13,u_edges:e.edges??!0,u_blur:e.blur??.25,u_fadeIn:e.fadeIn??.85,u_fadeOut:e.fadeOut??.3,u_density:e.density??5.03,u_gradient:e.gradient??.56})}),w=a({__name:`hero-color-panel`,setup(a){return(a,n)=>(s(),e(i(f),{title:`Color in motion.`,subtitle:`Five panels.`,description:`Build a spectrum of moving light from a few colors. The layout adapts to the space it has.`,"desktop-shader-props":{density:5,angle1:.65,speed:1.75},"tech-stack":[{name:`Vue`,version:`3`},{name:`WebGL`,version:`2`}],"cta-props":{label:`Explore effects`,href:`#/bg-animated-gradient`,target:`_self`}}))}});export{w as default};