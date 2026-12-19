"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Cross-sections of a tube around a vertical figure eight. The two lobes pass
// in front of and behind each other at the centre.
function buildSculpture() {
  return Array.from({length: 104}, (_, i) => {
    const t = Math.PI * 2 * i / 104;
    const x = 74 * Math.sin(2 * t);
    const y = 138 * Math.sin(t);
    const z = 47 * Math.cos(t);
    const tangent = Math.atan2(138 * Math.cos(t), 148 * Math.cos(2 * t));
    const dx = 43 * Math.sin(tangent);
    const dy = -43 * Math.cos(tangent);
    return Array.from({length: 32}, (_, j) => {
      const angle = j / 32 * 2 * Math.PI;
      return [x + dx * Math.cos(angle), y + dy * Math.cos(angle), z + 43 * Math.sin(angle)];
    });
  });
}

export default function About() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const rings = buildSculpture();
    const pose = {yaw: -.24, roll: .13};
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, 800, 800);
      const {yaw, roll} = pose;
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      ctx.save();
      ctx.translate(400, 400);
      ctx.scale(2, 2);
      ctx.rotate(roll);
      const projected = rings.map(points => {
        const path = new Path2D();
        let depth = 0;
        for (const [x, y, z] of points) {
          const distance = z * cos - x * sin;
          const perspective = 520 / (520 - distance);
          path.lineTo((x * cos + z * sin) * perspective, y * perspective);
          depth += distance;
        }
        path.closePath();
        return {path, z: depth / points.length};
      });
      ctx.lineWidth = 1.6;
      for (const ring of projected.sort((a, b) => a.z - b.z)) {
        const brightness = Math.min(1, Math.max(0, (ring.z + 85) / 155));
        ctx.strokeStyle = `hsl(${10 + 16 * brightness} 100% ${33 + 42 * brightness}%)`;
        ctx.fillStyle = "#231b1b88";
        ctx.fill(ring.path);
        ctx.stroke(ring.path);
      }
      ctx.restore();
    }
    draw();
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: surface, start: "top bottom", end: "bottom top", scrub: .7 };
      gsap.fromTo(pose, {yaw: -1.5, roll: -.4}, {yaw: 1.5, roll: .8, onUpdate: draw, ease: "none", scrollTrigger: trigger});
      return () => {
        pose.yaw = -.24;
        pose.roll = .13;
        draw();
      };
    });
    return () => motion.revert();
  }, []);

  return (
    <section className="about wrap" id="about" aria-labelledby="about-heading">
      <div className="sculpture">
        <canvas ref={canvas} width={800} height={800} aria-hidden="true" />
      </div>
      <div className="bio">
        <h2 className="kicker" id="about-heading">About me</h2>
        <p>For <em>8 years</em>, I’ve worked on both sides of the screen. I lead IT teams and build the software people use every day.</p>
        <p>As a freelancer, I work across web, mobile and desktop. My first question is always the same. What’s slowing you down?</p>
      </div>
    </section>
  );
}
