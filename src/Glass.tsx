import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const art = import.meta.env.BASE_URL + "prism.webp";

// Trace a ray through both surfaces of each glass sphere. A separate index of
// refraction for each channel gives the rim a little chromatic dispersion.
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D studio;
uniform float time;
uniform vec2 pointer;
vec2 traceRay(vec3 n,float ior){
  vec3 ray=refract(vec3(0.,0.,-1.),n,1./ior);
  vec3 exitPoint=n-2.*dot(n,ray)*ray;
  vec3 outgoing=refract(ray,-exitPoint,ior);
  return .5+exitPoint.xy*.28+outgoing.xy*.55+pointer*.08;
}
vec4 droplet(vec2 point,vec2 origin,float radius){
  vec2 p=(point-origin)/radius;
  float d=dot(p,p);
  if(d>=1.) return vec4(0.);
  vec3 n=vec3(p.x,-p.y,sqrt(1.-d));
  vec3 reflected=reflect(vec3(0.,0.,-1.),n);
  vec3 col=vec3(texture2D(studio,traceRay(n,1.43)).r,texture2D(studio,traceRay(n,1.45)).g,texture2D(studio,traceRay(n,1.47)).b);
  float edge=pow(1.-n.z,2.);
  col=mix(col,vec3(.87,.94,1.),.3+.32*n.z);
  col=mix(col,vec3(.1,.26,.68),smoothstep(.75,.95,d)*.6);
  col+=edge*.86;
  col+=vec3(.9)*pow(max(0.,dot(reflected,normalize(vec3(-.6,.72,.24)))),12.);
  col+=vec3(.6,.7,.95)*pow(max(0.,dot(reflected,normalize(vec3(.4,-.92,.1)))),6.);
  return vec4(col,1.-smoothstep(.94,1.,d));
}
void main(){
  vec2 q=vec2(uv.x,1.-uv.y);
  vec4 a=droplet(q,vec2(.199,.177+.013*sin(time))+pointer*.028,.045);
  vec4 b=droplet(q,vec2(.887,.373+.017*cos(time*.84))-pointer*.022,.022);
  vec4 c=droplet(q,vec2(.274,.838+.012*sin(time+.9))-pointer*.045,.028);
  gl_FragColor=a+b+c;
}`;

function renderGlass(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  point: () => number[],
) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
  });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, src] of [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 pos; varying vec2 uv; void main(){uv=.5+.5*pos;gl_Position=vec4(pos,0.,1.);}",
    ],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const attr = gl.getAttribLocation(program, "pos");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  const t = gl.getUniformLocation(program, "time"),
    mouse = gl.getUniformLocation(program, "pointer");
  let id = 0,
    last = -100;
  function draw(now: number) {
    if (now - last > 32) {
      const [x, y] = point();
      gl!.uniform1f(t, now * 0.001);
      gl!.uniform2f(mouse, x, y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      last = now;
    }
    id = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting) id = requestAnimationFrame(draw);
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(id);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
  };
}

export function Glass({ still }: { still: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    img = useRef<HTMLImageElement>(null);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const rx = useSpring(x, { stiffness: 55, damping: 15 }),
    ry = useSpring(y, { stiffness: 55, damping: 15 });
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x.set((0.5 - e.clientY / innerHeight) * 12);
      y.set((e.clientX / innerWidth - 0.5) * 16);
    };
    const image = img.current!;
    let release: (() => void) | undefined;
    function init() {
      if (
        canvas.current &&
        image.naturalWidth &&
        matchMedia("(min-width: 760px)").matches
      )
        release = renderGlass(canvas.current, image, () => [
          ry.get() / 8,
          rx.get() / 6,
        ]);
    }
    if (image.complete) init();
    else image.addEventListener("load", init);
    window.addEventListener("pointermove", move);
    return () => {
      release?.();
      image.removeEventListener("load", init);
      window.removeEventListener("pointermove", move);
    };
  }, [still, x, y, rx, ry]);
  return (
    <div className="sculpture" aria-hidden="true">
      <motion.div
        className="sculpture-inner"
        style={still ? {} : { rotateX: rx, rotateY: ry }}
      >
        <img
          ref={img}
          width="1254"
          height="1254"
          fetchPriority="high"
          src={art}
          alt=""
        />
        <canvas ref={canvas} width="920" height="920" />
      </motion.div>
    </div>
  );
}
