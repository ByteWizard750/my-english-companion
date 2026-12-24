import { brightness } from "./Voice";
import type { Mood } from "./Maya";
// Coordinates are calibrated to maya1 at 480 x 480. Orthographic facial relief mesh.
const vertex = `
attribute vec2 xy;
uniform vec4 face;uniform float spread;
uniform vec4 pose;
varying vec2 uv;
float bell(vec2 z){return exp(-dot(z,z));}
void main(){
 uv=xy/480.;
 vec2 p=xy;
 vec2 nose=p-vec2(263.,159.);
 float head=1.-smoothstep(88.,165.,length(nose*vec2(1.,.78)));
 float z=62.*bell(nose/vec2(90.,114.))+21.*bell(nose/vec2(16.,23.));
 for(int i=0;i<2;i++){
 vec2 d=p-(i==0?vec2(221.,139.):vec2(286.,124.));
 d.y+=d.x*.20;
 float lid=bell(d/vec2(19.,16.));
 p.x+=face.w*bell(d/vec2(10.,7.));
 p.y+=face.y*lid*(2.-1.06*d.y)-face.z*bell((d+vec2(0.,26.))/vec2(21.,10.));
 }
 vec2 m=p-vec2(273.,202.);
 m.y+=m.x*.27;
 float lips=bell(m/vec2(24.,16.));
 float jaw=bell((m-vec2(0.,32.))/vec2(38.,26.));
 float drop=face.x*9.;
 p.y+=(drop-4.8)*clamp(m.y/6.,-0.4,1.)*lips+jaw*drop*.47;
 p.y-=pose.z*bell(vec2((abs(m.x)-26.)/11.,m.y/13.));
 p.x+=(.14+spread)*drop*sign(m.x)*lips;
 float hand=bell((xy-vec2(108.,365.))/vec2(67.,54.));
 p.y-=hand*(face.z*1.55+pose.z*1.4+pose.w*42.);
 float angle=pose.x*head;
 vec2 q=p-vec2(251.,244.);
 p+=vec2(-q.y,q.x)*angle;
 p+=vec2(pose.y,pose.w)*z;
 p.y+=pose.w*18.*bell((xy-vec2(250.,372.))/vec2(156.,77.));
 gl_Position=vec4(p.x/240.-1.,1.-p.y/240.,-z/256.,1.);
}`;
const fragment = `precision mediump float;varying vec2 uv;uniform sampler2D portrait;
void main(){gl_FragColor=texture2D(portrait,uv);}`;
export function rig(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  state: () => Mood,
  level: () => number,
  fail: () => void,
) {
  const g = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
  });
  if (!g) throw Error("No WebGL");
  const program = g.createProgram()!;
  for (const [kind, source] of [
    [g.VERTEX_SHADER, vertex],
    [g.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = g.createShader(kind)!;
    g.shaderSource(shader, source);
    g.compileShader(shader);
    if (!g.getShaderParameter(shader, g.COMPILE_STATUS))
      throw Error("Shader unavailable");
    g.attachShader(program, shader);
    g.deleteShader(shader);
  }
  g.linkProgram(program);
  if (!g.getProgramParameter(program, g.LINK_STATUS))
    throw Error("Link failed");
  g.useProgram(program);
  const buffer = g.createBuffer(),
    texture = g.createTexture();
  const mesh: number[] = [];
  // Denser vertices over the face, sparse shoulders and hair.
  const grid = (a: number, b: number) => {
    const v: number[] = [];
    for (let i = 0; i < 480; i += i >= a && i < b ? 2 : 10) v.push(i);
    return [...v, 480];
  };
  const xs = grid(180, 330),
    ys = grid(80, 260);
  for (let j = 1; j < ys.length; j++) {
    const y = ys[j - 1],
      bottom = ys[j];
    mesh.push(0, y);
    for (const x of xs) mesh.push(x, y, x, bottom);
    mesh.push(480, bottom);
  }
  g.bindBuffer(g.ARRAY_BUFFER, buffer);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array(mesh), g.STATIC_DRAW);
  const pos = g.getAttribLocation(program, "xy");
  g.enableVertexAttribArray(pos);
  g.vertexAttribPointer(pos, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, texture);
  for (const param of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T])
    g.texParameteri(g.TEXTURE_2D, param, g.CLAMP_TO_EDGE);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
  const shape = g.getUniformLocation(program, "spread");
  let width = 0;
  const face = g.getUniformLocation(program, "face"),
    pose = g.getUniformLocation(program, "pose");
  let frame = 0,
    gaze = 0,
    target = 0,
    glance = 0,
    nod = 0,
    prior = state(),
    blink = 2.1,
    last = -100,
    t = 0,
    jaw = 0,
    smile = 0,
    brow = 0,
    lean = 0;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const mood = state();
    if ((mood === "paused" && last >= 0) || document.hidden || now - last < 30)
      return;
    t += Math.min(now - last, 50) / 1000;
    last = now;
    const lid = Math.max(0, 1 - Math.abs(t - blink) * 10);
    if (t > blink + 0.18) blink = t + 2.6 + Math.random() * 3;
    if (mood !== prior) {
      prior = mood;
      nod = ["listening", "asking", "encouraging", "correcting"].includes(mood)
        ? 1
        : 0;
      glance = t;
    }
    if (t >= glance) {
      target =
        mood === "thinking"
          ? 2.4
          : mood === "listening"
            ? 0
            : (Math.random() - 0.5) * 2.6;
      glance = t + 0.8 + Math.random() * 1.7;
    }
    gaze += (target - gaze) * 0.22;
    nod *= 0.91;
    const power = level();
    jaw += (power - jaw) * (power > jaw ? 0.77 : 0.42);
    brow +=
      ((["asking", "explaining", "greeting", "demonstrating"].includes(mood)
        ? 3
        : mood === "thinking"
          ? -1
          : 0) -
        brow) *
      0.12;
    smile +=
      ((["encouraging", "celebrating", "greeting"].includes(mood) ? 3 : 0) -
        smile) *
      0.15;
    lean +=
      ((mood === "listening" ? -0.047 : mood === "thinking" ? 0.044 : 0) -
        lean) *
      0.12;
    width += ((brightness() - 0.44) * 0.57 - width) * 0.42;
    g!.uniform1f(shape, width);
    g!.uniform4f(face, jaw, lid, brow, gaze);
    g!.uniform4f(
      pose,
      lean + 0.012 * Math.sin(t * 1.71),
      0.05 * Math.sin(t * 0.93),
      smile,
      0.022 * Math.sin(t * 2.3) + jaw * 0.023 + 0.11 * nod * Math.sin(10 * nod),
    );
    g!.clear(g!.COLOR_BUFFER_BIT);
    g!.drawArrays(g!.TRIANGLE_STRIP, 0, mesh.length / 2);
    canvas.dataset.draw = now.toFixed(1);
    canvas.dataset.jaw = jaw.toFixed(2);
  }
  canvas.addEventListener("webglcontextlost", fail);
  tick(performance.now());
  return () => {
    cancelAnimationFrame(frame);
    canvas.removeEventListener("webglcontextlost", fail);
    g.deleteTexture(texture);
    g.deleteBuffer(buffer);
    g.deleteProgram(program);
  };
}
