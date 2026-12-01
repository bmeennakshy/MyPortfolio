import { useMemo } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

function ParticlesBackground() {
  const particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  const options = useMemo(
    () => ({
      background: {
        color: { value: "#000000" },
      },
      fpsLimit: 60,
      particles: {
        color: { value: "#ffffff" },
        links: {
          color: "#991b1b",
          distance: 150,
          enable: true,
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
        },
        number: {
          value: 70,
          density: { enable: true },
        },
        opacity: { value: 0.5 },
        shape: { type: "circle" },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <Particles
      id="tsparticles"
      particlesLoaded={async () => {}}
      options={options}
    />
  );
}

export default ParticlesBackground;