import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as T from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import paths from "./mark.json";
const vertexShader = `varying vec3 n,v,p;
void main(){p=position;n=normalMatrix*normal;vec4 a=modelViewMatrix*vec4(position,1.);v=-a.xyz;gl_Position=projectionMatrix*a;}`;
const fragmentShader = `varying vec3 n,v,p; uniform vec2 light;
void main(){
 vec3 N=normalize(n),V=normalize(v);
 vec3 R=reflect(-V,N);
 float x=R.x+.24*light.x+0.26*sin(p.y*.014), y=R.y+light.y*.3;
 float f=pow(1.-max(dot(N,V),0.),3.);
 float s=.55+.29*N.y-.19*N.x+.25*N.z+.13*sin(x*4.+y*3.);
 float stripe=smoothstep(.33,.36,y+x*.35)*(1.-smoothstep(.37,.8,y+x*.35));
 float dark=smoothstep(.0,.06,-y-.24)*(1.-smoothstep(.32,.52,-y));
 vec3 c=mix(vec3(.24,.125,.002),vec3(1.,.86,.002),clamp(s,0.,1.));
 c=mix(c,vec3(1.,.977,.07),smoothstep(.68,.95,N.z)*(.85+.15*sin(x*4.)));
 c*=1.-dark*.67*(1.-smoothstep(.35,.91,N.z));
 c+=vec3(.55,.52,.34)*stripe+vec3(.7,.67,.55)*pow(abs(sin(4.*x+2.*y)),55.)*.52;
 c+=f*vec3(.7,.72,.93)+.013*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,72.7)))*1582.);
 gl_FragColor=vec4(c,1.);
}`;
function Mark({ state, ready }: any) {
  const g = useRef<T.Group>(null),
    u = useMemo(() => ({ light: { value: new T.Vector2() } }), []);
  const meshes = useMemo(
    () =>
      paths.map((d) => {
        const path = new SVGLoader().parse(
          '<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="' +
            d +
            '"/></svg>',
        ).paths[0];
        const geo = new T.ExtrudeGeometry(SVGLoader.createShapes(path), {
          depth: 54,
          bevelSegments: 10,
          bevelSize: 4,
          bevelThickness: 6,
          curveSegments: 12,
        });
        geo.translate(-174, -133, -27);
        geo.rotateX(Math.PI);
        return geo;
      }),
    [],
  );
  useFrame(({ camera, clock, size }, dt) => {
    const m = g.current!,
      a = 1 - Math.exp(-6 * dt),
      t = clock.elapsedTime,
      { x, y, z } = state.current;
    if (!m.userData.ready) {
      m.userData.ready = true;
      ready();
    }
    const width = size.width,
      height = size.height,
      small = width <= 760;
    const unit = (2 * Math.tan(Math.PI / 8) * 700) / height;
    camera.position.z = 700 - 120 * Math.sin(z * 2);
    m.visible = z < 1.5;
    camera.position.x = x * 13;
    camera.position.y = -y * 9;
    camera.lookAt(0, 0, 0);
    m.position.set(
      (small ? 0 : 0.229) * width * unit,
      (small ? -0.24 * height : 0) * unit +
        Math.sin(t * 1.35) * 6 +
        z * height * 0.43 * unit,
      0,
    );
    m.scale.setScalar(
      (Math.min(width * (small ? 0.53 : 0.39), height * (small ? 0.34 : 0.74)) *
        unit) /
        304,
    );
    m.rotation.x +=
      (-0.23 + y * 0.22 + Math.sin(t * 0.67) * 0.045 + z * 0.8 - m.rotation.x) *
      a;
    m.rotation.y +=
      (-0.43 + x * 0.24 + Math.cos(t * 0.57) * 0.07 + z * 1.45 - m.rotation.y) *
      a;
    m.rotation.z += (0.22 + x * 0.07 + z * 0.25 - m.rotation.z) * a;
    m.children[1].position.x = z * 100;
    m.children[1].position.y = -z * 90 + Math.sin(t * 1.35 + 0.8) * 4;
    u.light.value.lerp(new T.Vector2(x, -y), a);
  });
  return (
    <group ref={g} rotation={[-0.23, -0.12, 0.22]}>
      {meshes.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <shaderMaterial {...{ vertexShader, fragmentShader, uniforms: u }} />
        </mesh>
      ))}
    </group>
  );
}
// One draw call carries the same fragments between chapter landmarks.
function Fragments({ state }: any) {
  const ref = useRef<T.InstancedMesh>(null);
  const obj = useMemo(() => new T.Object3D(), []);
  const count = innerWidth < 760 ? 64 : 160;
  useFrame(({ clock, size }, dt) => {
    const { x, y, chapter } = state.current,
      mesh = ref.current;
    const w = (size.width / size.height) * 630,
      t = clock.elapsedTime;
    const f = Math.min(1, dt * 5);
    const step = (mesh.userData.step = T.MathUtils.lerp(
      mesh.userData.step || 0,
      chapter,
      f,
    ));
    const a = Math.floor(step),
      mix = T.MathUtils.smoothstep(step - a, 0, 1);
    for (let i = 0; i < count; i++) {
      const k = i / count,
        u = i * 2.39996 + t * 0.1,
        g = ((i % 4) * Math.PI) / 2 + 0.77;
      const rad = 30 + 125 * (k % 0.25);
      const coord = (n: number) => {
        switch (n) {
          case 0:
            return [0.22 * w + Math.sin(u) * 170, Math.cos(u) * 140, -110, 0];
          case 1:
            return [
              Math.sin(u) * w * 0.53,
              Math.cos(i * 31 + t * 0.2) * 310,
              Math.sin(i * 27) * 210,
              3 + k * 10,
            ];
          case 2:
            return [
              w * (0.21 + 0.15 * Math.cos(g)) + Math.sin(u) * rad,
              Math.sin(g) * 130 + Math.cos(u) * rad,
              -85 + 50 * Math.sin(u),
              7,
            ];
          case 3:
            return [
              w * 0.2 + Math.cos(g) * k * 280,
              Math.sin(g) * k * 185,
              Math.cos(u) * 70,
              5,
            ];
          case 4:
            return [
              w * (k - 0.5),
              Math.sin(k * 6 + t * 0.2) * 130 + Math.cos(u) * 22,
              60 * Math.sin(u),
              6,
            ];
          case 5:
            return [Math.sin(u) * w * 0.45, Math.cos(u) * 270, -180, 1];
          default:
            return [0, 0, -300, 0];
        }
      };
      const q = coord(a),
        r = coord(a + 1),
        at = (j: number) => q[j] + (r[j] - q[j]) * mix;
      obj.position.set(at(0) + x * k * 22, at(1) - y * k * 22, at(2));
      obj.rotation.set(u * 0.2, g, u * 0.5);
      obj.scale.setScalar(at(3));
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 0.48]} />
      <meshBasicMaterial color="#fff71e" />
    </instancedMesh>
  );
}
export default function World(props: any) {
  return (
    <Canvas
      camera={{ position: [0, 0, 700], fov: 45, far: 2500 }}
      dpr={[1, innerWidth < 760 ? 1.15 : 1.65]}
      gl={{ alpha: true, antialias: true }}
    >
      <AdaptiveDpr />
      <Mark {...props} />
      <Fragments state={props.state} />
    </Canvas>
  );
}
