import * as THREE from "three";

const HeroLights = () => {
  return (
    <>
      <spotLight
        intensity={70}
        position={[1, 5, 3]}
        angle={0.15}
        penumbra={0.2}
        color={"white"}
      />
      <spotLight
        intensity={40}
        position={[4, 6, 3]}
        angle={0.3}
        penumbra={0.5}
        color={"#4cc9f0"}
      />
      <spotLight
        intensity={40}
        position={[-3, 5, 5]}
        angle={0.35}
        penumbra={1}
        color={"#9d4edd"}
      />

      <primitive
        object={new THREE.RectAreaLight("#a259ff",8,3,2)}
        position={[1, 3, 4]}
        intensity={15}
        rotation={[-Math.PI / 4,Math.PI/4,0]}
      />

      <pointLight
        position={[0,1,0]}
        intensity={10}
        color={"#7209b7"}
      />
      <pointLight
        position={[1,2,-2]}
        intensity={10}
        color={"#7209b7"}
      />
    </>
  );
};

export default HeroLights;
