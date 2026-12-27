import{et as e,st as t,tn as n,wt as r}from"./index-BNXF5ORj.js";import{a,n as i,o,t as s}from"./shader-utils-B8dvGrII.js";import{n as c,r as l}from"./shader-C3ysAIXm.js";import{t as u}from"./create-shader-hero-UXG8eDN-.js";import{t as d}from"./mint-fold-CDlh-5he.js";var f=`#version 300 es
precision mediump float;

uniform sampler2D u_image;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${i}
${a}
${o}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  // u_contour is applied in 2 separate ranges:
  // - 0 to .4 sets the edge hardness, saturated above .4 (both branches below)
  // - .5 to 1 warps the stripes direction along the edges, inactive below .5 (see u_contour range 2)
  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  // u_contour range 2
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15.;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${s}

  fragColor = vec4(color, opacity);
}
`,p={measurePerformance:!1,workingSize:512,iterations:40},m={none:0,circle:1,daisy:2,diamond:3,metaballs:4},h=new URL(`liquid-metal-mask-3fZCowuy.png`,import.meta.url).href,{Hero:g,useHero:_,Root:v,Container:y,Content:b,Heading:x,Description:S,Actions:C,CTA:w,Badges:T,Visual:E,MobileVisual:D}=u({name:`HeroLiquidMetal`,slug:`hero-liquid-metal`,desktop:{width:1280,height:720,image:d,colorBack:`#ffffff00`,colorTint:`#539d88`,shape:void 0,repetition:3,softness:.8,shiftRed:.12,shiftBlue:-.12,distortion:.4,contour:.4,angle:0,speed:.58,scale:.93,fit:`contain`},mobile:{image:d,colorBack:`#ffffff00`,colorTint:`#539d88`,shape:void 0,repetition:3,softness:.8,shiftRed:.12,shiftBlue:-.12,distortion:.4,contour:.4,angle:0,speed:.58,scale:.88,fit:`contain`,style:{height:`100%`,width:`100%`}},fragment:f,maskUrl:h,fallback:`conic-gradient(from 223deg,#244752,#f6f9ff,#3a6168,#c5d9dd,#539d88,#f6f9ff,#244752)`,process:async e=>(await function(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=typeof e==`string`&&e.startsWith(`blob:`);return new Promise((a,i)=>{if(!e||!n){i(Error(`Invalid file or canvas context`));return}let o=r&&fetch(e).then(e=>e.headers.get(`Content-Type`)),s=new Image;s.crossOrigin=`anonymous`;let c=performance.now();s.onload=async()=>{let r,l=await o;r=l?l===`image/svg+xml`:typeof e==`string`?e.endsWith(`.svg`)||e.startsWith(`data:image/svg+xml`):e.type===`image/svg+xml`;let u=s.width||s.naturalWidth,d=s.height||s.naturalHeight;if(r){let e=4096,t=u/d;u>d?(u=e,d=e/t):(d=e,u=e*t),s.width=u,s.height=d}let f=Math.min(u,d),m=p.workingSize/f,h=Math.round(u*m),g=Math.round(d*m);p.measurePerformance&&(console.log(`[Processing Mode]`),console.log(`  Original: ${u}×${d}`),console.log(`  Working: ${h}×${g} (${(m*100).toFixed(1)}% scale)`),m<1&&console.log(`  Speedup: ~${Math.round(1/(m*m))}×`)),t.width=u,t.height=d;let _=document.createElement(`canvas`);_.width=h,_.height=g;let v=_.getContext(`2d`);v.drawImage(s,0,0,h,g);let y=performance.now(),b=v.getImageData(0,0,h,g).data,x=new Uint8Array(h*g),S=new Uint8Array(h*g),C=0;for(let e=0,t=0;e<b.length;e+=4,t++){let n=b[e+3]===0?0:1;x[t]=n,C+=n}let w=[],T=[];for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=e*h+t;x[n]&&(t===0||t===h-1||e===0||e===g-1||!x[n-1]||!x[n+1]||!x[n-h]||!x[n+h]||!x[n-h-1]||!x[n-h+1]||!x[n+h-1]||!x[n+h+1]?(S[n]=1,w.push(n)):T.push(n))}p.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-y).toFixed(2)}ms`),console.log(`  Shape pixels: ${C} / ${h*g} (${(C/(h*g)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${T.length}`),console.log(`  Boundary pixels: ${w.length}`));let E=function(e,t,n,r,a,i){let o=n.length,s=new Int32Array(o*4);for(let t=0;t<o;t++){let r=n[t],o=r%a,c=Math.floor(r/a);s[t*4+0]=o<a-1&&e[r+1]?r+1:-1,s[t*4+1]=o>0&&e[r-1]?r-1:-1,s[t*4+2]=c>0&&e[r-a]?r-a:-1,s[t*4+3]=c<i-1&&e[r+a]?r+a:-1}return{interiorPixels:n,boundaryPixels:r,pixelCount:o,neighborIndices:s}}(x,S,new Uint32Array(T),new Uint32Array(w),h,g),D=performance.now(),O=function(e,t,n,r,a){let i=p.iterations,o=new Float32Array(r*a),{interiorPixels:s,neighborIndices:c,pixelCount:l}=e,u=performance.now(),d=[],f=[];for(let e=0;e<l;e++){let t=s[e];(t%r+Math.floor(t/r))%2==0?d.push(e):f.push(e)}for(let e=0;e<i;e++){for(let e of d){let t=s[e],n=c[e*4+0],r=c[e*4+1],a=c[e*4+2],i=c[e*4+3],l=0;n>=0&&(l+=o[n]),r>=0&&(l+=o[r]),a>=0&&(l+=o[a]),i>=0&&(l+=o[i]),o[t]=1.9*((.01+l)/4)+-.8999999999999999*o[t]}for(let e of f){let t=s[e],n=c[e*4+0],r=c[e*4+1],a=c[e*4+2],i=c[e*4+3],l=0;n>=0&&(l+=o[n]),r>=0&&(l+=o[r]),a>=0&&(l+=o[a]),i>=0&&(l+=o[i]),o[t]=1.9*((.01+l)/4)+-.8999999999999999*o[t]}}if(p.measurePerformance){let e=performance.now()-u;console.log(`[Optimized Poisson Solver (SOR ω=1.9)]`),console.log(`  Working size: ${r}×${a}`),console.log(`  Iterations: ${i}`),console.log(`  Time: ${e.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${l}`),console.log(`  Speed: ${(i*l/(e*1e3)).toFixed(2)} Mpixels/sec`)}return o}(E,x,S,h,g);p.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-D).toFixed(2)}ms`);let k=0,A;for(let e=0;e<T.length;e++){let t=T[e];O[t]>k&&(k=O[t])}let j=document.createElement(`canvas`);j.width=h,j.height=g;let M=j.getContext(`2d`),N=M.createImageData(h,g);for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=e*h+t,r=n*4;if(!x[n])N.data[r]=255,N.data[r+1]=255,N.data[r+2]=255,N.data[r+3]=0;else{let e=255*(1-O[n]/k);N.data[r]=e,N.data[r+1]=e,N.data[r+2]=e,N.data[r+3]=255}}M.putImageData(N,0,0),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality=`high`,n.drawImage(j,0,0,h,g,0,0,u,d);let P=n.getImageData(0,0,u,d),F=document.createElement(`canvas`);F.width=u,F.height=d;let I=F.getContext(`2d`);I.drawImage(s,0,0,u,d);let L=I.getImageData(0,0,u,d);for(let e=0;e<P.data.length;e+=4){let t=L.data[e+3],n=P.data[e+3];t===0?(P.data[e]=255,P.data[e+1]=0):(P.data[e]=n===0?0:P.data[e],P.data[e+1]=t),P.data[e+2]=255,P.data[e+3]=255}n.putImageData(P,0,0),A=P,t.toBlob(e=>{if(!e)i(Error(`Failed to create PNG blob`));else{if(p.measurePerformance){let e=performance.now()-c;if(console.log(`[Total Processing Time] ${e.toFixed(2)}ms`),m<1){let t=e*(u*d/(h*g))**1.5;console.log(`[Estimated time at full resolution] ~${t.toFixed(0)}ms`),console.log(`[Time saved] ~${(t-e).toFixed(0)}ms (${Math.round(t/e)}× faster)`)}}a({imageData:A,pngBlob:e})}},`image/png`)},s.onerror=()=>i(Error(`Failed to load image`)),s.src=typeof e==`string`?e:URL.createObjectURL(e)})}(e)).pngBlob,uniforms:(e,t)=>({...l(e),u_colorBack:c(e.colorBack??`#ffffff00`),u_colorTint:c(e.colorTint??`#539d88`),u_image:t,u_isImage:!!t,u_repetition:e.repetition??6,u_shiftRed:e.shiftRed??1,u_shiftBlue:e.shiftBlue??-1,u_contour:e.contour??.4,u_softness:e.softness??.8,u_distortion:e.distortion??.4,u_angle:e.angle??0,u_shape:m[e.shape]??m.none})}),O=t({__name:`hero-liquid-metal`,setup(t){return(t,a)=>(r(),e(n(g),{title:`Liquid identity.`,subtitle:`Real reflections.`,description:`A metallic light study for the web. Change the tint and the shape, or bring your own transparent logo.`,"color-tint":`#63ae98`,distortion:.34,"tech-stack":[{name:`Vue`,version:`3`},{name:`WebGL`,version:`2`}],"cta-props":{label:`Explore effects`,href:`#/merging-bubbles`,target:`_self`}}))}});export{O as default};