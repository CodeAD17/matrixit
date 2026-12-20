'use client';

import { useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float t = u_time * 0.28;
    vec2 m = (u_mouse - 0.5) * vec2(0.16, 0.07);

    vec3 skyTop = vec3(0.70, 0.77, 0.82);
    vec3 skyGlow = vec3(0.89, 0.93, 0.96);
    float centerGlow = exp(-pow((uv.x - (0.5 + m.x * 0.35)) * 1.9, 2.0) - pow((uv.y - 0.92) * 2.1, 2.0));
    vec3 sky = mix(skyTop, skyGlow, clamp(centerGlow * 0.88 + smoothstep(0.45, 1.0, uv.y) * 0.28, 0.0, 1.0));

    vec3 sageCol = vec3(0.45, 0.69, 0.43);
    vec3 steelCol = vec3(0.39, 0.62, 0.80);
    float skyEdgeTint = smoothstep(0.45, 0.88, 1.0 - uv.y);
    vec3 edgeBounce = mix(sageCol, steelCol, smoothstep(0.12, 0.88, uv.x));
    sky = mix(sky, edgeBounce * 0.88 + vec3(0.18), skyEdgeTint * 0.16);

    float x = uv.x + m.x * 0.18;
    float arch = 0.61
      + 0.085 * cos((x - 0.5) * 5.2 + sin(t * 0.55) * 0.18)
      + 0.022 * sin(x * 7.5 - t * 0.95)
      + 0.012 * sin(x * 13.0 + t * 1.25)
      + m.y * 0.35;

    float dBack = uv.y - arch;

    float frontArch = 0.34
      + 0.17 * pow(abs(x - 0.5) * 1.95, 1.85)
      + 0.028 * sin(x * 6.0 + t * 0.72)
      + 0.013 * cos(x * 11.0 - t * 1.05)
      + m.y * 0.55;
    float dFront = uv.y - frontArch;

    vec3 abyss = vec3(0.016, 0.036, 0.062);
    vec3 navyMid = vec3(0.048, 0.115, 0.192);
    vec3 navyLight = vec3(0.095, 0.195, 0.295);

    float flowWave = 0.5 + 0.5 * sin(uv.x * 4.5 - t * 0.8 + noise(vec2(uv.x * 3.0, t * 0.4)) * 1.4);
    vec3 ridgeHue = mix(sageCol, steelCol, smoothstep(0.16, 0.84, uv.x + sin(t * 0.45) * 0.06));
    float crestBand = exp(-pow(max(-dBack, 0.0) * 6.8, 1.65));
    float crestHair = exp(-abs(dBack) * 115.0) * smoothstep(-0.02, 0.008, -dBack);

    float sweep = exp(-pow((uv.x - fract(t * 0.11 + 0.25) * 1.4 + 0.2) * 3.6, 2.0));

    vec3 backWaveCol = mix(abyss, navyMid, smoothstep(0.08, 0.65, uv.y));
    backWaveCol = mix(backWaveCol, ridgeHue * 0.62 + navyLight * 0.42, crestBand * (0.62 + 0.25 * flowWave));
    backWaveCol += ridgeHue * crestHair * (0.85 + 0.45 * sweep);
    backWaveCol += mix(sageCol, steelCol, uv.x) * exp(-pow((uv.y - arch + 0.02) * 8.0, 2.0)) * 0.18 * (0.6 + 0.4 * sweep);

    float backMask = 1.0 - smoothstep(-0.006, 0.008, dBack);
    vec3 col = mix(sky, backWaveCol, backMask);

    float upperMist = exp(-max(dBack, 0.0) * 18.0) * smoothstep(-0.01, 0.01, dBack);
    col = mix(col, mix(sageCol, steelCol, uv.x) * 0.45 + sky * 0.6, upperMist * 0.34);

    float frontMask = 1.0 - smoothstep(-0.006, 0.009, dFront);
    float frontRim = exp(-pow(max(-dFront, 0.0) * 10.5, 1.55));
    float frontHair = exp(-abs(dFront) * 130.0) * smoothstep(-0.015, 0.005, -dFront);
    float frontSide = smoothstep(0.08, 0.92, uv.x + cos(t * 0.35) * 0.05);
    vec3 frontTint = mix(sageCol, steelCol, frontSide);

    vec3 frontCol = mix(vec3(0.010, 0.024, 0.044), navyMid * 0.85, smoothstep(0.05, 0.55, uv.y));
    frontCol += frontTint * frontRim * 0.42 * (0.72 + 0.28 * sin(t * 0.9 + uv.x * 5.0));
    frontCol += mix(vec3(0.76, 0.90, 0.75), vec3(0.72, 0.87, 0.96), frontSide) * frontHair * 0.58;

    float bowlShadow = exp(-pow((uv.x - 0.5) * 2.1, 2.0) - pow((uv.y - 0.45) * 4.5, 2.0));
    col = mix(col, frontCol, frontMask);
    col *= 1.0 - bowlShadow * 0.32;

    float bottomFade = smoothstep(0.26, 0.0, uv.y);
    col = mix(col, vec3(0.012, 0.025, 0.044), bottomFade * 0.78);

    float g = (hash(gl_FragCoord.xy + vec2(fract(u_time * 1.7) * 97.0, fract(u_time * 0.9) * 53.0)) - 0.5) * 0.036;
    col += g;

    float vig = 1.0 - smoothstep(0.55, 1.18, length((uv - 0.5) * vec2(1.15, 0.95)));
    col *= mix(0.78, 1.0, vig);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export function HeroWaveShader({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglReady(false);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let rafId = 0;
    let simTime = 0;
    let lastTs = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!pausedRef.current && !prefersReduced) {
        simTime += dt;
      }

      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.045;
      m.y += (m.targetY - m.y) * 0.045;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, simTime);
      gl.uniform2f(mouseLoc, m.x, m.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (pausedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      mouseRef.current.targetY = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (!webglReady) {
    return (
      <img
        src="/images/hero-wave.jpg"
        alt=""
        className="h-full w-full object-cover object-[50%_38%]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
}
