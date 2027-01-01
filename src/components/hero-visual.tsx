"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, Globe2, UsersRound } from "lucide-react";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 110, damping: 19, mass: 0.7 });
  const rotateY = useSpring(rawY, { stiffness: 110, damping: 19, mass: 0.7 });

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-y * 9);
    rawY.set(x * 11);
  }

  function reset() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div className="hero-visual-wrap" aria-label="A visual map connecting people, services and businesses">
      <motion.div
        ref={ref}
        className="hero-visual"
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 900 }}
        initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="visual-topline"><span>ONE CONNECTED ECOSYSTEM</span><span className="visual-index">01 / 03</span></div>
        <svg className="connection-lines" viewBox="0 0 640 520" role="img" aria-labelledby="map-title">
          <title id="map-title">People, services and businesses connected through digital touchpoints</title>
          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity=".05" />
              <stop offset=".48" stopColor="currentColor" stopOpacity=".48" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".08" />
            </linearGradient>
          </defs>
          <path d="M84 126 C190 118 204 218 312 239 S470 334 560 378" />
          <path d="M102 405 C185 341 198 274 312 239 S430 118 536 95" />
          <path d="M84 126 C179 215 204 332 102 405" />
          <path d="M536 95 C474 182 443 300 560 378" />
          <path d="M84 126 C258 87 357 175 536 95" />
          <path d="M102 405 C269 460 412 422 560 378" />
          <circle className="map-node map-node-a" cx="84" cy="126" r="5" />
          <circle className="map-node map-node-b" cx="536" cy="95" r="5" />
          <circle className="map-node map-node-c" cx="102" cy="405" r="5" />
          <circle className="map-node map-node-d" cx="560" cy="378" r="5" />
          <circle className="map-core" cx="312" cy="239" r="17" />
          <circle className="map-pulse" cx="312" cy="239" r="32" />
        </svg>
        <div className="orbit-label orbit-label-people"><span className="orbit-icon"><UsersRound size={17} /></span><span><small>01 / PEOPLE</small><b>Human first</b></span></div>
        <div className="orbit-label orbit-label-services"><span className="orbit-icon"><Globe2 size={17} /></span><span><small>02 / SERVICES</small><b>Connected by design</b></span></div>
        <div className="orbit-label orbit-label-business"><span className="orbit-icon"><BriefcaseBusiness size={17} /></span><span><small>03 / BUSINESSES</small><b>Ready for what&apos;s next</b></span></div>
        <div className="visual-center-mark">L<span>·</span>D<span>·</span>S</div>
        <div className="visual-caption">Strategy, creativity<br />and technology in motion <ArrowUpRight size={15} /></div>
      </motion.div>
    </div>
  );
}
