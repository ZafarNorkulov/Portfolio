import React, { Suspense, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  View,
  useTexture,
} from '@react-three/drei';
import Loader from '../Loader';

const Ball = (props) => {
  const [decal] = useTexture([props.imgUrl]);

  return (
    <group position={props.position || [0, 0, 0]} scale={props.scale || 1}>
    <Float speed={2.5} rotationIntensity={1} floatIntensity={2}>
      <>
        <mesh castShadow receiveShadow scale={2.75}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#3d3d3d"
            polygonOffset
            polygonOffsetFactor={-5}
            flatShading
          />
          <Decal
            position={[0, 0, 1]}
            rotation={[2 * Math.PI, 0, 6.25]}
            flatShading
            map={decal}
          />
        </mesh>
      </>
    </Float>
    </group>
  );
};

const BallCanvas = ({ icon }) => {
  return (
    <Canvas frameloop="always" gl={{ preserveDrawingBuffer: true }}>
      <Suspense fallback={<Loader />}>
        <OrbitControls enableZoom={false} position0={0} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[0, 0, 0.05]} />
        <Ball imgUrl={icon} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

// Every ball is rendered by ONE shared canvas (browsers allow only ~16 WebGL
// contexts). Each <BallView> gets its own scene and camera, clipped to `track`.
const BallView = ({ track, icon }) => (
  <View track={track}>
    <ambientLight intensity={0.25} />
    <directionalLight position={[0, 0, 0.05]} />
    <Suspense fallback={null}>
      <Ball imgUrl={icon} />
    </Suspense>
  </View>
);

// drei's <View> needs a canvas that covers the viewport, hence `fixed`.
// Views only clear their own rectangle, so wipe the whole canvas first.
const ClearCanvas = () => {
  useFrame(({ gl }) => {
    gl.setScissorTest(false);
    gl.clear(true, true, true);
  }, 0);
  return null;
};

const BallsCanvas = ({ children }) => {
  // #balls-root lives inside the page wrapper (see pages/home.jsx), so the
  // fixed canvas stays below the navbar (z-20) but above the page sections.
  const [target, setTarget] = useState(null);
  useEffect(() => setTarget(document.getElementById('balls-root')), []);
  if (!target) return null;

  return createPortal(
    <Canvas
      frameloop="always"
      gl={{ alpha: true }}
      style={{ pointerEvents: 'none' }}
      className="!fixed inset-0 z-10">
      <ClearCanvas />
      {children}
    </Canvas>,
    target
  );
};

export { BallView, BallsCanvas };
export default BallCanvas;
