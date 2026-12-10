(()=>{"use strict";const m=document.getElementById("heroIsland");if(!m)return;const T=document.documentElement,z=T.getAttribute("data-quality");if(z==="lite"||z==="mid"||T.getAttribute("data-motion")==="off"||window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){m.style.display="none";return}const x={matches:!1,addEventListener:function(){}},o=m.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,premultipliedAlpha:!0,powerPreference:"low-power"});if(!o)return;const B={grass:[.451,.749,.235],dirt:[.482,.337,.216],stone:[.478,.494,.529],deep:[.353,.369,.404],water:[.196,.478,.784],leaf:[.243,.541,.216],trunk:[.361,.259,.157],sand:[.816,.741,.522],flower:[.867,.31,.302],gold:[.949,.741,.243],rock:[.427,.443,.478],lava:[.925,.361,.141]},tt={top:{shade:1,kind:0},bottom:{shade:.48,kind:0},east:{shade:.86,kind:0},west:{shade:.66,kind:0},south:{shade:.78,kind:0},north:{shade:.62,kind:0}};function V(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const et=6.5,F=V(20261208),C=[F()*6.28,F()*6.28,F()*6.28];function nt(t){return et+Math.sin(t*2+C[0])*.55+Math.sin(t*3.7+C[1])*.32+Math.sin(t*6.1+C[2])*.2}const l=new Map,v=(t,e,n)=>t+","+e+","+n,K=(t,e,n,i)=>{e>-13&&l.set(v(t,e,n),i)},b=new Map;for(let t=-9;t<=9;t++)for(let e=-9;e<=9;e++){const n=Math.hypot(t,e),i=Math.atan2(e,t),c=nt(i);if(n>c)continue;const f=1-n/c*(n/c),s=Math.round(1.7*f+.55*Math.sin(t*.9+e*1.3)*(n<c-1?1:0));b.set(t+","+e,s);const r=n<3.05,a=3+Math.round(7.5*Math.pow(f,1.35));for(let d=s;d>=s-a;d--){let h;r&&d>=s-1?h="water":d===s?h=r?"water":"grass":d>=s-2?h=r?"sand":"dirt":d>s-a+2?h="stone":h="deep",K(t,d,e,h)}}function O(t,e,n,i){const c=b.get(t+","+e);if(c===void 0)return;for(let s=1;s<=i;s++)K(t,c+s,e,"trunk");const f=c+i;for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++)for(let a=0;a<=2;a++){if(Math.abs(s)+Math.abs(r)+a>n+1||s===0&&r===0&&a<2)continue;const h=v(t+s,f+a,e+r);l.has(h)||l.set(h,"leaf")}}O(-3,-2,2,4),O(3,2,1,3),O(-1,3,1,2),[[2,1],[1,4],[-2,3],[4,-3],[-4,2],[3,3],[-3,4]].forEach(([t,e],n)=>{const i=b.get(t+","+e);i!==void 0&&l.get(v(t,i,e))==="grass"&&K(t,i+1,e,n%4===0?"gold":"flower")});function Y(t,e,n,i,c){const f=V(c);for(let s=-i;s<=i;s++)for(let r=-i;r<=i;r++)for(let a=-i;a<=0;a++){const d=Math.hypot(s,r)+Math.abs(a)*.6;d>i+f()*.9||l.set(v(t+s,e+a,n+r),a===0&&d<i-.1?"grass":"rock")}}Y(-9,5,5,1.6,11),Y(10,-2,-4,1.2,23);const N=[[3,1],[4,1],[4,2]];for(let t=0;t<N.length;t++){const[e,n]=N[t],i=b.get(e+","+n);if(i!==void 0)for(let c=0;c<9+t;c++){const f=i-1-c;l.has(v(e,f,n))||l.set(v(e,f,n),"waterfall")}}for(const[t,e]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){const n=b.get(t+","+e);if(n===void 0)continue;let i=n;for(;l.has(v(t,i,e))&&i>-14;)i--;i>-12&&l.set(v(t,i,e),"lava")}const w=[],ot=[{d:[0,1,0],f:"top",quad:[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]},{d:[0,-1,0],f:"bottom",quad:[[0,0,0],[0,0,1],[1,0,1],[1,0,0]]},{d:[1,0,0],f:"east",quad:[[1,0,0],[1,0,1],[1,1,1],[1,1,0]]},{d:[-1,0,0],f:"west",quad:[[0,0,1],[0,0,0],[0,1,0],[0,1,1]]},{d:[0,0,1],f:"south",quad:[[1,0,1],[0,0,1],[0,1,1],[1,1,1]]},{d:[0,0,-1],f:"north",quad:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]}],it=[0,1,2,0,2,3];function at(t,e,n,i,c){const f=B[i]||B.stone,s=tt[c.f].shade,r=.95+.1*((Math.sin(t*3.1+n*2.7+e*1.9)+1)*.5),a=e<0?Math.max(.66,1+e*.028):1,d=f[0]*s*r*a,h=f[1]*s*r*a,vt=f[2]*s*r*a,pt=i==="water"?1:i==="leaf"?2:i==="rock"?3:i==="lava"?4:i==="waterfall"?5:0,U=c.quad;for(const j of it)w.push(t+U[j][0],e+U[j][1],n+U[j][2],Math.min(1,d),Math.min(1,h),Math.min(1,vt),pt,t,e,n)}for(const[t,e]of l){const[n,i,c]=t.split(",").map(Number);for(const f of ot)l.has(v(n+f.d[0],i+f.d[1],c+f.d[2]))||at(n,i,c,e,f)}let S=1/0,D=-1/0;for(const t of l.keys()){const e=Number(t.split(",")[1]);e<S&&(S=e),e>D&&(D=e)}const rt=(S+D)*.5,E=10;for(let t=1;t<w.length;t+=E)w[t]-=rt;const st=`#version 300 es
  precision highp float;
  in vec3 aPos;
  in vec3 aCol;
  in float aKind;
  in vec3 aOrigin;
  uniform mat4 uProj;
  uniform mat4 uView;
  uniform mat4 uModel;
  uniform float uTime;
  out vec3 vCol;
  out float vKind;
  out float vDepth;

  void main() {
    vec3 p = aPos;

    // agua: ondula en Y con dos senos cruzados
    if (aKind > 0.5 && aKind < 1.5) {
      p.y += (sin(p.x * 1.7 + uTime * 1.45) + sin(p.z * 2.1 - uTime * 1.05)) * 0.035;
    }
    // hojas: se mecen, m\xE1s fuerte en la punta del bloque
    if (aKind > 1.5 && aKind < 2.5) {
      float f = 0.5 + 0.5 * sin(uTime * 1.15 + aOrigin.x * 0.9 + aOrigin.z * 0.7 + aOrigin.y * 0.4);
      p.x += f * 0.050;
      p.z += f * 0.032;
    }
    // cascada: se estira hacia abajo con un pulso rapido
    if (aKind > 4.5) {
      p.y += sin(uTime * 3.2 + p.x * 1.6 + p.z * 1.1) * 0.030;
    }
    // rocas sat\xE9lite: flotan libres, desfasadas por su origen
    if (aKind > 2.5) {
      p.y += sin(uTime * 0.62 + aOrigin.x * 0.5 + aOrigin.z * 0.35) * 0.42;
      p.x += cos(uTime * 0.40 + aOrigin.z * 0.6) * 0.18;
    }

    vec4 world = uModel * vec4(p, 1.0);
    gl_Position = uProj * uView * world;
    vCol = aCol;
    vKind = aKind;
    vDepth = world.y;
  }`,ct=`#version 300 es
  precision highp float;
  in vec3 vCol;
  in float vKind;
  in float vDepth;
  uniform float uTime;
  out vec4 fragColor;

  void main() {
    vec3 c = vCol;

    // agua: respira entre azul profundo y celeste, con brillo que corre
    if (vKind > 0.5 && vKind < 1.5) {
      float k = 0.5 + 0.5 * sin(uTime * 1.1 + vDepth * 2.4);
      c = mix(c * 0.84, min(vec3(1.0), c * 1.30), k);
      float glint = pow(max(0.0, sin(uTime * 0.9 + vDepth * 5.0)), 18.0);
      c += vec3(0.55, 0.72, 0.85) * glint * 0.35;
    }

    // cascada: vetas verticales que bajan
    if (vKind > 4.5) {
      float f = 0.5 + 0.5 * sin(uTime * 4.0 - vDepth * 7.0);
      c = mix(c * 0.80, min(vec3(1.0), c * 1.34), f);
      c += vec3(0.30, 0.45, 0.55) * pow(f, 6.0);
    }

    // lava: respira entre naranja y amarillo
    if (vKind > 3.5 && vKind < 4.5) {
      float k = 0.5 + 0.5 * sin(uTime * 1.7 + vDepth * 2.2);
      c = mix(vec3(0.95, 0.30, 0.07), vec3(1.0, 0.78, 0.32), k);
    }

    // hojas: micro variaci\xF3n para que el follaje no quede plano
    if (vKind > 1.5 && vKind < 2.5) {
      c *= 0.94 + 0.12 * (0.5 + 0.5 * sin(uTime * 0.8 + vDepth * 3.7));
    }

    fragColor = vec4(c, 1.0);
  }`;function H(t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)?n:(console.warn("[isla] "+o.getShaderInfoLog(n)),null)}const G=H(o.VERTEX_SHADER,st),W=H(o.FRAGMENT_SHADER,ct);if(!G||!W)return;const u=o.createProgram();if(o.attachShader(u,G),o.attachShader(u,W),o.linkProgram(u),!o.getProgramParameter(u,o.LINK_STATUS)){console.warn("[isla] link: "+o.getProgramInfoLog(u));return}o.useProgram(u);const X=o.createVertexArray();o.bindVertexArray(X);const ft=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,ft),o.bufferData(o.ARRAY_BUFFER,new Float32Array(w),o.STATIC_DRAW);const dt=E*4,k=(t,e,n)=>{const i=o.getAttribLocation(u,t);i<0||(o.enableVertexAttribArray(i),o.vertexAttribPointer(i,e,o.FLOAT,!1,dt,n))};k("aPos",3,0),k("aCol",3,12),k("aKind",1,24),k("aOrigin",3,28);const y={proj:o.getUniformLocation(u,"uProj"),view:o.getUniformLocation(u,"uView"),model:o.getUniformLocation(u,"uModel"),time:o.getUniformLocation(u,"uTime")};o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.disable(o.CULL_FACE),o.clearColor(0,0,0,0),o.clearDepth(1);function lt(t,e,n,i){const c=1/Math.tan(t/2),f=1/(n-i);return new Float32Array([c/e,0,0,0,0,c,0,0,0,0,(i+n)*f,-1,0,0,2*i*n*f,0])}function ut(t,e,n){let i=t[0]-e[0],c=t[1]-e[1],f=t[2]-e[2],s=Math.hypot(i,c,f)||1;const r=[i/s,c/s,f/s],a=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]];s=Math.hypot(a[0],a[1],a[2])||1,a[0]/=s,a[1]/=s,a[2]/=s;const d=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]];return new Float32Array([a[0],d[0],r[0],0,a[1],d[1],r[1],0,a[2],d[2],r[2],0,-(a[0]*t[0]+a[1]*t[1]+a[2]*t[2]),-(d[0]*t[0]+d[1]*t[1]+d[2]*t[2]),-(r[0]*t[0]+r[1]*t[1]+r[2]*t[2]),1])}function ht(t,e,n,i){const c=Math.cos(t),f=Math.sin(t),s=Math.cos(n),r=Math.sin(n),a=i;return new Float32Array([c*a,0,-f*a,0,f*r*a,s*a,c*r*a,0,f*s*a,-r*a,c*s*a,0,0,e,0,1])}const p={frames:0,tris:Math.round(w.length/(E*3)),w:0,h:0};let R=[0,0],M=[0,0],g=0,L=!0,Q=0,J=0;const mt=performance.now(),Z=Math.min(1.15,window.devicePixelRatio||1);function q(){const t=m.getBoundingClientRect();if(!t.width||!t.height)return;const e=Math.max(160,Math.round(t.width*Z)),n=Math.max(120,Math.round(t.height*Z));e===p.w&&n===p.h||(p.w=e,p.h=n,m.width=e,m.height=n,o.viewport(0,0,e,n),x.matches&&I(performance.now()))}function I(t){const e=(t-mt)/1e3,n=-.62+Math.sin(e*.22)*.3+M[0]*.18,i=Math.sin(e*.72)*.2,c=Math.sin(e*.38)*.03+M[1]*.045;o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),o.useProgram(u),o.bindVertexArray(X),o.uniformMatrix4fv(y.proj,!1,lt(33*Math.PI/180,p.w/p.h,1,200)),o.uniformMatrix4fv(y.view,!1,ut([0,11.4,46],[0,.4,0],[0,1,0])),o.uniformMatrix4fv(y.model,!1,ht(n,i,c,1)),o.uniform1f(y.time,e),o.drawArrays(o.TRIANGLES,0,w.length/E),p.frames++}function _(t){if(g=0,!L||document.hidden)return;if(t-J<33){g=requestAnimationFrame(_);return}J=t;const e=Math.min(.1,Math.max(.008,(t-(Q||t-16))/1e3));Q=t;const n=1-Math.exp(-e*4.5);M[0]+=(R[0]-M[0])*n,M[1]+=(R[1]-M[1])*n,I(t),g=requestAnimationFrame(_)}function A(){if(!g){if(x.matches){I(performance.now());return}g=requestAnimationFrame(_)}}function P(){g&&cancelAnimationFrame(g),g=0}window.addEventListener("resize",q,{passive:!0}),window.addEventListener("pointermove",t=>{R[0]=t.clientX/window.innerWidth*2-1,R[1]=-(t.clientY/window.innerHeight*2-1)},{passive:!0}),"ResizeObserver"in window&&new ResizeObserver(q).observe(m);function $(){return m.offsetParent!==null&&getComputedStyle(m).opacity!=="0"}"IntersectionObserver"in window&&new IntersectionObserver(t=>{L=t[0].isIntersecting,L&&$()?A():P()},{threshold:.01}).observe(m),new MutationObserver(()=>{$()?L&&A():P()}).observe(T,{attributes:!0,attributeFilter:["class"]}),document.addEventListener("visibilitychange",()=>{document.hidden?P():A()}),x.addEventListener&&x.addEventListener("change",()=>{P(),A()}),T.classList.add("has-island"),q(),A(),window.__island=p})();
