import{et as e,st as t,tn as n,wt as a}from"./index-BNXF5ORj.js";import{n as i,r,t as o}from"./shader-C3ysAIXm.js";import{t as s}from"./create-shader-hero-UXG8eDN-.js";import{t as c}from"./mint-fold-CDlh-5he.js";var l={maxColorCount:10},u=`#version 300 es
precision highp float;

in mediump vec2 v_imageUV;
in mediump vec2 v_objectUV;
out vec4 fragColor;

uniform sampler2D u_image;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${l.maxColorCount}];
uniform float u_colorsCount;

uniform float u_angle;
uniform float u_noise;
uniform float u_innerGlow;
uniform float u_outerGlow;
uniform float u_contour;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1. - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1. - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float circle(vec2 uv, vec2 c, vec2 r) {
  return 1. - smoothstep(r[0], r[1], length(uv - c));
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float shadowShape(vec2 uv, float t, float contour) {
  vec2 scaledUV = uv;

  // base shape tranjectory
  float posY = mix(-1., 2., t);

  // scaleX when it's moving down
  scaledUV.y -= .5;
  float mainCircleScale = sst(0., .8, posY) * lst(1.4, .9, posY);
  scaledUV *= vec2(1., 1. + 1.5 * mainCircleScale);
  scaledUV.y += .5;

  // base shape
  float innerR = .4;
  float outerR = 1. - .3 * (sst(.1, .2, t) * (1. - sst(.2, .5, t)));
  float s = circle(scaledUV, vec2(.5, posY - .2), vec2(innerR, outerR));
  float shapeSizing = sst(.2, .3, t) * sst(.6, .3, t);
  s = pow(s, 1.4);
  s *= 1.2;

  // flat gradient to take over the shadow shape
  float topFlattener = 0.;
  {
    float pos = posY - uv.y;
    float edge = 1.2;
    topFlattener = lst(-.4, 0., pos) * (1. - sst(.0, edge, pos));
    topFlattener = pow(topFlattener, 3.);
    float topFlattenerMixer = (1. - sst(.0, .3, pos));
    s = mix(topFlattener, s, topFlattenerMixer);
  }

  // apple right circle
  {
    float visibility = sst(.6, .7, t) * (1. - sst(.8, .9, t));
    float angle = -2. -t * TWO_PI;
    float rightCircle = circle(uv, vec2(.95 - .2 * cos(angle), .4 - .1 * sin(angle)), vec2(.15, .3));
    rightCircle *= visibility;
    s = mix(s, 0., rightCircle);
  }

  // apple top circle
  {
    float topCircle = circle(uv, vec2(.5, .19), vec2(.05, .25));
    topCircle += 2. * contour * circle(uv, vec2(.5, .19), vec2(.2, .5));
    float visibility = .55 * sst(.2, .3, t) * (1. - sst(.3, .45, t));
    topCircle *= visibility;
    s = mix(s, 0., topCircle);
  }

  float leafMask = circle(uv, vec2(.53, .13), vec2(.08, .19));
  leafMask = mix(leafMask, 0., 1. - sst(.4, .54, uv.x));
  leafMask = mix(0., leafMask, sst(.0, .2, uv.y));
  leafMask *= (sst(.5, 1.1, posY) * sst(1.5, 1.3, posY));
  s += leafMask;

  // apple bottom circle
  {
    float visibility = sst(.0, .4, t) * (1. - sst(.6, .8, t));
    s = mix(s, 0., visibility * circle(uv, vec2(.52, .92), vec2(.09, .25)));
  }

  // random balls that are invisible if apple logo is selected
  {
    float pos = sst(.0, .6, t) * (1. - sst(.6, 1., t));
    s = mix(s, .5, circle(uv, vec2(.0, 1.2 - .5 * pos), vec2(.1, .3)));
    s = mix(s, .0, circle(uv, vec2(1., .5 + .5 * pos), vec2(.1, .3)));

    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * sst(.7, .5, t)), vec2(.07, .22)));
    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * (1. - sst(.5, .7, t))), vec2(.07, .22)));
    s /= max(1e-4, sst(1., .85, uv.y));
  }

  s = clamp(0., 1., s);
  return s;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).g;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).g;

  return sum / norm;
}

void main() {
  vec2 uv = v_objectUV + .5;
  uv.y = 1. - uv.y;

  vec2 imgUV = v_imageUV;
  imgUV -= .5;
  imgUV *= 0.5714285714285714;
  imgUV += .5;
  float imgSoftFrame = getImgFrame(imgUV, .03);

  vec4 img = texture(u_image, imgUV);
  vec2 dudx = dFdx(imgUV);
  vec2 dudy = dFdy(imgUV);

  if (img.a == 0.) {
    fragColor = u_colorBack;
    return;
  }

  float t = .1 * u_time;
  t -= .3;

  float tCopy = t + 1. / 3.;
  float tCopy2 = t + 2. / 3.;

  t = mod(t, 1.);
  tCopy = mod(tCopy, 1.);
  tCopy2 = mod(tCopy2, 1.);

  vec2 animationUV = imgUV - vec2(.5);
  float angle = -u_angle * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  animationUV = vec2(
  animationUV.x * cosA - animationUV.y * sinA,
  animationUV.x * sinA + animationUV.y * cosA
  ) + vec2(.5);

  float shape = img[0];

  img[1] = blurEdge3x3(u_image, imgUV, dudx, dudy, 8., img[1]);

  float outerBlur = 1. - mix(1., img[1], shape);
  float innerBlur = mix(img[1], 0., shape);
  float contour = mix(img[2], 0., shape);

  outerBlur *= imgSoftFrame;

  float shadow = shadowShape(animationUV, t, innerBlur);
  float shadowCopy = shadowShape(animationUV, tCopy, innerBlur);
  float shadowCopy2 = shadowShape(animationUV, tCopy2, innerBlur);

  float inner = .8 + .8 * innerBlur;
  inner = mix(inner, 0., shadow);
  inner = mix(inner, 0., shadowCopy);
  inner = mix(inner, 0., shadowCopy2);

  inner *= mix(0., 2., u_innerGlow);

  inner += (u_contour * 2.) * contour;
  inner = min(1., inner);
  inner *= (1. - shape);

  float outer = 0.;
  {
    t *= 3.;
    t = mod(t - .1, 1.);

    outer = .9 * pow(outerBlur, .8);
    float y = mod(animationUV.y - t, 1.);
    float animatedMask = sst(.3, .65, y) * (1. - sst(.65, 1., y));
    animatedMask = .5 + animatedMask;
    outer *= animatedMask;
    outer *= mix(0., 5., pow(u_outerGlow, 2.));
    outer *= imgSoftFrame;
  }

  inner = pow(inner, 1.2);
  float heat = clamp(inner + outer, 0., 1.);

  heat += (.005 + .35 * u_noise) * (fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  float mixer = heat * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  float outerShape = 0.;
  for (int i = 1; i < ${l.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float m = clamp(mixer - float(i - 1), 0., 1.);
    if (i == 1) {
      outerShape = m;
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

  color += .02 * (fract(sin(dot(uv + 1., vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  fragColor = vec4(color, opacity);
}
`;function d(e,t,n,a){if(a<=0)return e.slice();let i=new Uint8ClampedArray(t*n),r=new Uint32Array(t*n);for(let a=0;a<n;a++){let n=0;for(let i=0;i<t;i++){let o=a*t+i,s=e[o]??0;n+=s,r[o]=n+(a>0?r[o-t]??0:0)}}for(let e=0;e<n;e++){let o=Math.max(0,e-a),s=Math.min(n-1,e+a);for(let n=0;n<t;n++){let c=Math.max(0,n-a),l=Math.min(t-1,n+a),u=s*t+l,d=s*t+(c-1),f=(o-1)*t+l,p=(o-1)*t+(c-1),m=r[u]??0,h=c>0?r[d]??0:0,g=o>0?r[f]??0:0,_=c>0&&o>0?r[p]??0:0,v=m-h-g+_,y=(l-c+1)*(s-o+1);i[e*t+n]=Math.round(v/y)}}return i}function f(e,t,n,a,i){if(a<=0||i<=1)return d(e,t,n,a);let r=e,o=e;for(let e=0;e<i;e++)r=o=d(r,t,n,a);return o}var p=`#version 300 es
precision highp float;
in mediump vec2 v_imageUV;
out vec4 fragColor;
uniform sampler2D u_image;
uniform vec4 u_colorBack;
uniform vec4 u_colors[${l.maxColorCount}];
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
}`,m=new URL(`heatmap-mask-Cncrl7Fw.png`,import.meta.url).href,{Hero:h,useHero:g,Root:_,Container:v,Content:y,Heading:b,Description:x,Actions:S,CTA:C,Badges:w,Visual:T,MobileVisual:E}=s({name:`HeroHeatmap`,slug:`hero-heatmap`,desktop:{width:1280,height:720,image:c,fit:`contain`,colors:[`#08084a`,`#083bfe`,`#01b9ed`,`#00f2ac`,`#47ffad`,`#b7ffd0`,`#fffed1`],colorBack:`#040618`,contour:.5,angle:0,noise:0,innerGlow:.5,outerGlow:.5,speed:.58,scale:.93},mobile:{image:c,fit:`contain`,colors:[`#08084a`,`#083bfe`,`#01b9ed`,`#00f2ac`,`#47ffad`,`#b7ffd0`,`#fffed1`],colorBack:`#00000000`,contour:.5,angle:0,noise:0,innerGlow:.4,outerGlow:.35,speed:.58,scale:.88,style:{height:`100%`,width:`100%`}},fragment:u,bundledFragment:p,maskUrl:m,fallback:`radial-gradient(#fffed1,#00f2ac,#0846fb,#040618)`,process:async e=>(await function(e){let t=document.createElement(`canvas`);return new Promise((n,a)=>{let i=new Image;i.crossOrigin=`anonymous`,i.addEventListener(`load`,()=>{(typeof e==`string`?e.endsWith(`.svg`):e.type===`image/svg+xml`)&&(i.width=1e3,i.height=1e3);let r=i.naturalWidth/i.naturalHeight,o=1e3,s=1e3;r>1?s=Math.floor(1e3/r):o=Math.floor(1e3*r),t.width=o+750,t.height=s+750;let c=t.getContext(`2d`,{willReadFrequently:!0});if(!c)throw Error(`Failed to get canvas 2d context`);c.fillStyle=`white`,c.fillRect(0,0,t.width,t.height),c.drawImage(i,375,375,o,s);let{width:l,height:u}=t,d=c.getImageData(0,0,l,u).data,p=l*u,m=new Uint8ClampedArray(p);for(let e=0;e<p;e++){let t=e*4,n=d[t]??0,a=d[t+1]??0,i=d[t+2]??0;m[e]=.299*n+.587*a+.114*i|0}let h=f(m,l,u,150,3),g=f(m,l,u,18,3),_=f(m,l,u,5,1),v=c.createImageData(l,u),y=v.data;for(let e=0;e<p;e++){let t=e*4;y[t]=_[e]??0,y[t+1]=h[e]??0,y[t+2]=g[e]??0,y[t+3]=255}c.putImageData(v,0,0),t.toBlob(e=>{e?n({blob:e}):a(Error(`Failed to create PNG blob`))},`image/png`)}),i.addEventListener(`error`,()=>{a(Error(`Failed to load image`))}),i.src=typeof e==`string`?e:URL.createObjectURL(e)})}(e)).blob,uniforms:(e,t)=>({...r(e),u_colorBack:i(e.colorBack??`#ffffff00`),...o(e.colors??[],l.maxColorCount),u_contour:e.contour??.5,u_angle:e.angle??0,u_noise:e.noise??0,u_innerGlow:e.innerGlow??.5,u_outerGlow:e.outerGlow??.5,u_image:t})}),D=t({__name:`hero-heatmap`,setup(t){return(t,i)=>(a(),e(n(h),{title:`Heat signature.`,subtitle:`One symbol.`,description:`Transform a transparent mark into a glowing field. Adjust the contour and let the colors travel.`,"inner-glow":.55,"outer-glow":.45,"tech-stack":[{name:`Vue`,version:`3`},{name:`WebGL`,version:`2`}],"cta-props":{label:`Explore effects`,href:`#/hero-liquid-metal`,target:`_self`}}))}});export{D as default};