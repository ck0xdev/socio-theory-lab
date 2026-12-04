"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAGMENT_SHADER = [
  "precision mediump float;",
  "uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uScroll;",
  "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}",
  "float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);",
  "return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}",
  "mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}",
  "float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){v+=a*noise(p);p=rot(.62)*p*2.02;a*=.5;}return v;}",
  "void main(){",
  "vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;",
  "float t=uTime*.055;",
  "vec2 q=uv*1.35+vec2(t*.42,-t*.26-uScroll*.55);",
  "float n=fbm(q);float n2=fbm(q*2.25+n+vec2(-t*.3,t*.18));",
  "vec3 deep=vec3(.0039,.0706,.196);vec3 mid=vec3(.0078,.102,.259);vec3 dark=vec3(.0031,.063,.169);",
  "vec3 col=mix(deep,mid,smoothstep(.18,.85,n));",
  "col=mix(col,dark,n2*.4);",
  "float band=fbm(uv*1.15+vec2(t*.22,-t*.38)+n*.6);",
  "float near=smoothstep(1.15,.15,length(uv-vec2(.72,-.34)));",
  "col+=vec3(.89,.733,.384)*smoothstep(.52,.95,band)*near*.26;",
  "col+=vec3(.89,.733,.384)*exp(-7.*length(uv-uMouse))*.12;",
  "col*=1.-.34*length(uv*vec2(.72,1.));",
  "gl_FragColor=vec4(col,1.);}",
].join("\n");

export function HeroWebgl() {
  const holderRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const holder = holderRef.current;
    const canvas = canvasRef.current;
    if (!holder || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    } catch {
      return;
    }
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (prog) gl.deleteProgram(prog);
      return;
    }

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uScroll = gl.getUniformLocation(prog, "uScroll");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = Math.floor(holder.clientWidth * dpr);
      const h = Math.floor(holder.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl!.viewport(0, 0, w, h);
      }
    };
    resize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const onPointerMove = (e: PointerEvent) => {
      const r = holder.getBoundingClientRect();
      if (r.bottom < 0) return;
      tx = (e.clientX - r.left - r.width / 2) / r.height;
      ty = (r.height / 2 - (e.clientY - r.top)) / r.height;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: "80px" },
      );
      observer.observe(holder);
    }

    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (!visible) return;
      resize();
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      gl!.uniform2f(uRes, canvas.width, canvas.height);
      gl!.uniform1f(uTime, (now - start) / 1000);
      gl!.uniform2f(uMouse, mx, my);
      gl!.uniform1f(
        uScroll,
        Math.min(1, window.scrollY / Math.max(1, holder.offsetHeight)),
      );
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      observer?.disconnect();
      gl?.deleteBuffer(buf);
      gl?.deleteProgram(prog);
      gl?.deleteShader(vs);
      gl?.deleteShader(fs);
    };
  }, []);

  return (
    <div className="hero-webgl" ref={holderRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
