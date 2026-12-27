import{$ as e,Dt as t,et as n,nt as r,st as i,tn as a,wt as o}from"./index-BNXF5ORj.js";var s=new URL(`retro-terminal-BbOWALaz.webp`,import.meta.url).href,c=[`data-frame`],l=[`src`],u={class:`cu-retro-monitor`},d=[`src`,`alt`],f={key:1},p=i({__name:`mac-screen`,props:{gifUrl:{},alt:{default:`Screen content`},frameSrc:{}},setup(n){return(i,p)=>(o(),r(`div`,{class:`cu-retro-mac`,"data-frame":n.frameSrc?`custom`:`terminal`},[e(`img`,{src:n.frameSrc||a(s),alt:`Retro desktop display`,decoding:`async`},null,8,l),e(`div`,u,[t(i.$slots,`default`,{},()=>[n.gifUrl?(o(),r(`img`,{key:0,src:n.gifUrl,alt:n.alt},null,8,d)):(o(),r(`em`,f,`hello.`))])])],8,c))}}),m=i({__name:`mac-screen`,setup(e){function t(e,t){return`<path fill="${e}" d="M0 64${t.flatMap((e,n)=>n===0?[]:Array.from({length:8},(r,i)=>Math.round(t[n-1]+(e-t[n-1])*i/8))).map(e=>`V`+e+`h1`).join(``)}V64Z"/>`}let r=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#ef967c"/><stop offset=".58" stop-color="#ffd39d"/>
    </linearGradient>
  </defs>
  <rect width="96" height="64" fill="url(#sky)"/>
  <circle cx="49" cy="33" r="20" fill="#fff3ba"/>
  ${t(`#91d4a1`,[43,41,39,38,40,38,35,32,28,32,38,36,39])}
  ${t(`#47b596`,[39,36,32,34,38,41,44,43,40,36,32,36,38])}
  ${t(`#1d8e79`,[45,42,44,46,49,47,44,42,37,34,38,41,43])}
  ${t(`#09665c`,[50,48,46,47,51,53,55,54,52,50,48,51,52])}
  ${t(`#03413e`,[47,43,46,49,51,55,57,60,58,56,54,52,49])}
</svg>`);return(e,t)=>(o(),n(a(p),{"gif-url":r,alt:`Pixel mountains`}))}});export{m as default};