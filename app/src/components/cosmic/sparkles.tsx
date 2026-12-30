"use client";
import { useId } from "react";
import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { tsParticles } from "@tsparticles/engine";
import type { Container } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { clsx as cn } from "clsx";
import { motion, useAnimation } from "motion/react";

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};
export const SparklesCore = (props: ParticlesProps) => {
  const {
    id,
    className,
    background,
    minSize,
    maxSize,
    speed,
    particleColor,
    particleDensity,
  } = props;
  const [init, setInit] = useState(false);
  useEffect(() => {
    loadSlim(tsParticles).then(() => {
      setInit(true);
    });
  }, []);
  const controls = useAnimation();

  const particlesLoaded = async (container?: Container) => {
    if (container) {
      controls.start({
        opacity: 1,
        transition: {
          duration: 1,
        },
      });
    }
  };

  const generatedId = useId();
  return (
    <motion.div initial={{ opacity: 0 }} animate={controls} className={cn("sparkles-core", className)}>
      {init && (
        <Particles
          id={id || generatedId}
          className={"sparkles-particles"}
          particlesLoaded={particlesLoaded}
          options={{
            background: { color: { value: background || "transparent" } },
            fullScreen: { enable: false },
            fpsLimit: 30,
            particles: {
              color: { value: particleColor || "#ffffff" },
              move: { enable: true, speed: { min: 0.1, max: 0.5 }, outModes: { default: "out" } },
              number: { value: particleDensity || 24 },
              opacity: { value: { min: 0.1, max: 0.65 }, animation: { enable: true, speed: speed || 0.5, sync: false } },
              shape: { type: "circle" },
              size: { value: { min: minSize || 1, max: maxSize || 3 } },
            },
            detectRetina: true,
          }}
        />
      )}
    </motion.div>
  );
};
