import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import HackerRoom from "../components/HackerRoom";
import CanvasLoader from "../components/CanvasLoader";
import { Leva, useControls } from "leva";
import { useMediaQuery } from "react-responsive";
import { calculateSizes } from "../constants";
import Target from "../components/Target";
import ReactLogo from "../components/ReactLogo";
import Cube from "../components/Cube";
import Rings from "../components/Rings";
import HeroCamera from "../components/HeroCamera";
import Button from "../components/Button";
const Hero = () => {
  // const x = useControls("HackerRoom", {
  //   positionX: {
  //     value: 2.5,
  //     min: -10,
  //     max: 10,
  //   },
  //   positionY: {
  //     value: 2.5,
  //     min: -10,
  //     max: 10,
  //   },
  //   positionZ: {
  //     value: 2.5,
  //     min: -10,
  //     max: 10,
  //   },
  //   rotationX: {
  //     value: 0,
  //     min: -10,
  //     max: 10,
  //   },
  //   rotationY: {
  //     value: 0,
  //     min: -10,
  //     max: 10,
  //   },
  //   rotationZ: {
  //     value: 0,
  //     min: -10,
  //     max: 10,
  //   },
  //   scale: {
  //     value: 1,
  //     min: 0.1,
  //     max: 10,
  //   },
  // });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section className="min-h-screen w-full flex flex-col relative" id="home">
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3">
        <p className="sm:text-3xl text-2xl font-medium text-white text-center font-generalsans">
          Hi, I am Abhinay
          <span className="waving-hand">🤚</span>
        </p>
        <p className="hero_tag text-gray_gradient">
          Building Products & Brands
        </p>
      </div>

      <div className="w-full h-full absolute inset-0">
        {/* <Leva /> */}
        <Canvas className="w-full h-full">
          <Suspense fallback={<CanvasLoader />}>
            <perspectiveCamera makeDefault position={[0, 0, 20]} />

            <HeroCamera isMobile={isMobile}>
              <HackerRoom
                //   scale={[x.scale, x.scale, x.scale]}
                //   position={[x.rotationX, x.rotationY, x.rotationZ]}
                //   rotation={[x.positionX, x.positionY, x.positionZ]}
                position={sizes.deskPosition}
                rotation={[0, -Math.PI, 0]}
                scale={sizes.deskScale}
              />
            </HeroCamera>
            <group>
              <Target
                position={sizes.targetPosition}
                scale={0.75}
                rotation={[0.6, -6.0, 0.4]}
                // scale={[x.scale, x.scale, x.scale]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                // position={[x.positionX, x.positionY, x.positionZ]}
              />
              <ReactLogo
                position={sizes.reactLogoPosition}
                scale={0.075}
                rotation={[0, -0.6, 0]}
                // scale={[x.scale, x.scale, x.scale]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                // position={[x.positionX, x.positionY, x.positionZ]}
              />
              <Cube
                position={sizes.cubePosition}
                scale={0.1}
                rotation={[0, -0.6, 0]}
                // scale={[x.scale, x.scale, x.scale]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                // position={[x.positionX, x.positionY, x.positionZ]}
              />
              <Rings
                position={sizes.ringPosition}
                // scale={0.05}
                // rotation={[0, -0.6, 0]}
                // scale={[x.scale, x.scale, x.scale]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                // position={[x.positionX, x.positionY, x.positionZ]}
              />
            </group>
            <ambientLight intensity={1} />
            <directionalLight />
          </Suspense>
        </Canvas>
      </div>
      <div className="absolute bottom-7 left-0 right-0 w-full z-20 c-space">
        <a href="#about" className="w-fit">
          <Button name="Let's work together" isBeam  containerClass="sm:w-fit w-full sm:min-w-96"/>
        </a>
      </div>
    </section>
  );
};

export default Hero;
