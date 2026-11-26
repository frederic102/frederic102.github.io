// Hero field: a crumpled, grainy, glitching surface that the pointer smooths into a calm gradient.
// The pointer trail is painted into a small 2D canvas, uploaded as a texture each frame, and mixes rough vs smooth.
((FX) => {
  const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uWarp;
uniform sampler2D uTrail;
uniform vec3 uBg;
uniform vec3 uInk;
uniform vec3 uAcc;
uniform vec3 uDeep;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
const mat2 M=mat2(1.6,1.2,-1.2,1.6);
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=M*p;a*=.5;}return v;}
float ridged(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){float n=1.-abs(noise(p)*2.-1.);v+=a*n*n;p=M*p;a*=.5;}return v;}
float height(vec2 p,float t){
  vec2 q=vec2(fbm(p+vec2(0.,t*.07)),fbm(p+vec2(5.2,1.3)-t*.06));
  return ridged(p*1.1+uWarp*q);
}
// tangled contours where nobody has touched it; the pointer irons them into evenly ruled lines
float level(vec2 p,vec2 uv,float s,float t){ return mix(height(p,t),uv.y*1.7,s); }
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float k=2.2/uRes.y;
  vec2 p=gl_FragCoord.xy*k;
  float s=smoothstep(.05,.7,texture2D(uTrail,uv).r);
  float t=uTime;
  float h0=level(p,uv,s,t);
  float hx=level(p+vec2(k,0.),uv+vec2(1./uRes.x,0.),s,t);
  float hy=level(p+vec2(0.,k),uv+vec2(0.,1./uRes.y),s,t);
  float K=11.;
  float v=h0*K;
  float g=length(vec2(hx-h0,hy-h0))*K+1e-4;
  float d=abs(fract(v)-.5)/g;
  float major=1.-step(.5,mod(floor(v),5.));
  float line=1.-smoothstep(.55+.5*major,1.5+.6*major,d);
  vec3 base=mix(uBg,uDeep,.55*smoothstep(.1,1.,uv.y)*smoothstep(0.,.9,uv.x));
  vec3 lineCol=mix(uInk,uAcc,s);
  float a=mix(.15+.15*major,.85,s);
  vec3 col=mix(base,lineCol,line*a);
  col=mix(col,uAcc,s*(1.-s)*.12);
  col+=(hash(gl_FragCoord.xy+fract(t*7.)*vec2(91.,37.))-.5)*.03;
  gl_FragColor=vec4(col,1.);
}`;

  let gl, prog, cv, tex, trail, tc, U = {}, w = 1, h = 1, tw = 1, th = 1;
  let visible = true, time = 9, last = null, idle = 0, ready = false;
  const Q = 0.72; // internal resolution factor; grain stays crisp from the CSS overlay

  function sh(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  function init() {
    cv = FX.$("#field");
    if (!cv) return;
    gl = cv.getContext("webgl", { antialias: false, alpha: false, depth: false, powerPreference: "high-performance" });
    if (!gl) { cv.remove(); return; } // the CSS gradient behind it stays
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) { console.warn(e); cv.remove(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const k of ["uRes", "uTime", "uWarp", "uTrail", "uBg", "uInk", "uAcc", "uDeep"]) U[k] = gl.getUniformLocation(prog, k);

    trail = document.createElement("canvas");
    tc = trail.getContext("2d");
    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.uniform1i(U.uTrail, 0);

    cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); ready = false; });
    ready = true;
    resize();
    recolor();
    addEventListener("resize", () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 120); });
    FX.watch(cv, (v) => { visible = v; }, "0px");
    if (FX.RM.matches) { draw(0); return; } // reduced motion: the field is rendered once and stays still
    FX.tick.add(step);
  }

  function resize() {
    if (!ready) return;
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(r.width * dpr * Q));
    h = Math.max(1, Math.round(r.height * dpr * Q));
    cv.width = w; cv.height = h;
    gl.viewport(0, 0, w, h);
    tw = 220; th = Math.max(1, Math.round(220 * r.height / Math.max(1, r.width)));
    trail.width = tw; trail.height = th;
    tc.fillStyle = "#000"; tc.fillRect(0, 0, tw, th);
    last = null;
    if (FX.RM.matches) draw(0);
  }

  function recolor() {
    if (!ready) return;
    const all = FX.colors(), c = all.gl;
    // the highlighter hue reads on ink; on paper the darker stroke version of it does
    gl.uniform3fv(U.uBg, c.bg); gl.uniform3fv(U.uInk, c.ink); gl.uniform3fv(U.uAcc, all.light ? c.accent : c.signal); gl.uniform3fv(U.uDeep, c.deep);
    if (FX.RM.matches) draw(0);
  }

  function stamp(x, y, r, a) {
    const g = tc.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    tc.fillStyle = g;
    tc.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function paintTrail(dt) {
    // fade toward rough; 8-bit residue below the shader's smoothstep floor is invisible
    tc.fillStyle = `rgba(0,0,0,${FX.damp(0.028, dt).toFixed(4)})`;
    tc.fillRect(0, 0, tw, th);
    const r = cv.getBoundingClientRect();
    const P = FX.pointer;
    const inside = P.active && P.x >= r.left && P.x <= r.right && P.y >= r.top && P.y <= r.bottom;
    const recent = performance.now() - P.at < 2500;
    let x, y, a = 0.5;
    if (inside && recent) {
      x = (P.x - r.left) / r.width * tw; y = (P.y - r.top) / r.height * th; idle = 0;
    } else {
      idle += dt;
      if (idle < 2.5) { last = null; return; }
      // nobody is touching it: a slow ghost pass shows what the surface does
      x = tw * (0.5 + 0.32 * Math.sin(time * 0.37)); y = th * (0.5 + 0.28 * Math.sin(time * 0.53 + 1.3)); a = 0.22;
    }
    const rad = tw * 0.085;
    if (!last) last = { x, y };
    const dx = x - last.x, dy = y - last.y, d = Math.hypot(dx, dy);
    const n = Math.min(24, Math.max(1, Math.ceil(d / (rad * 0.3))));
    for (let i = 1; i <= n; i += 1) stamp(last.x + dx * i / n, last.y + dy * i / n, rad * (1 + Math.min(0.6, d / tw)), a);
    last = { x, y };
  }

  function draw(dt) {
    if (!ready) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail);
    gl.uniform2f(U.uRes, w, h);
    gl.uniform1f(U.uTime, time);
    // breathing drift, about 0.3 Hz
    gl.uniform1f(U.uWarp, 1.9 + (dt ? 0.28 * Math.sin(time * Math.PI * 2 * 0.3) : 0));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function step(dt) {
    if (!visible || !ready) return;
    time += dt;
    paintTrail(dt);
    draw(dt);
  }

  FX.field = { init, recolor };
})(window.FX);
