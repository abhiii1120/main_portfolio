import { Canvas } from "@react-three/fiber";
import React, { Suspense } from "react";
import { workExperiences } from "../constants";
import { OrbitControls } from "@react-three/drei";
import CanvasLoader from "../components/CanvasLoader";
import Developer from "../components/Developer";
import { Leva, useControls } from "leva";

const Experience = () => {
    //     const x = useControls("HackerRoom", {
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
    //     value: 0.020,
    //     min: 0.01,
    //     max: 0.5,
    //   },
    // });

  return (
    <section className="c-space my-20" id="work">
      <div className="w-full text-white-600">
        <h3 className="head-text">My Work Experience</h3>

        <div className="work-container">
          <div className="work-canvas">
            {/* <Leva /> */}
            <Canvas>
              <ambientLight intensity={1} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 2}
                maxPolarAngle={Math.PI / 2}
                minAzimuthAngle={(-35 * Math.PI) / 180}
                maxAzimuthAngle={(35 * Math.PI) / 180}
              />
              <Suspense fallback={<CanvasLoader />}>
                <Developer
                  scale={0.035}
                  position={[-0.5, -2.7, 0.3]}
                  rotation={[-1.75, 0, 0]}
                  //          scale={[x.scale, x.scale, x.scale]}
                  // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                  // position={[x.positionX, x.positionY, x.positionZ]}
                />
              </Suspense>
            </Canvas>
          </div>
          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {workExperiences.map(
                ({ duration, icon, id, name, pos, title }) => (
                  <div
                    key={id}
                    className="work-content_container group"
                  >
                    <div className="flex flex-col h-full justify-start items-center py-2">
                      <div className="work-content_logo">
                        <img src={icon} alt="logo" className="w-full h-full" />
                      </div>
                      <div className="work-content_bar" />
                    </div>

                    <div className="sm:p-5 px-2.5 py-5">
                      <p className="font-bold text-white-800">{name}</p>
                      <p className="text-sm mb-5">
                        {pos} -- <span>{duration}</span>
                      </p>
                      <p className="group-hover:text-white transition-all ease-in-out duration-500">
                        {title}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
