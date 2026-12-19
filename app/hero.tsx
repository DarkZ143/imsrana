"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, LightIcon, Logo, Plane } from "./icons";

const scenes = ["Sunrise", "Daylight", "Midnight"] as const;
const links = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Experience", "#journey"],
];

function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="masthead wrap" onKeyDown={(e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <Logo />
      <div className="nav-controls">
        <a className="talk pill" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <Arrow direction="out" />
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <nav className={open ? "nav open" : "nav"} id="navigation" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Airplane() {
  const flight = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => () => { animation.current?.revert(); }, []);

  function fly() {
    if (!flight.current || animation.current?.isActive()) return;
    const jet = flight.current.querySelector("button");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const width = flight.current.clientWidth;
    animation.current = gsap.timeline({defaults: {ease: "power2.inOut"}})
      .to(jet, {x: width * 1.35, y: -width * .6, rotateY: -28, rotate: -12, scale: .3, opacity: 0, duration: .85, ease: "power2.in"})
      .set(jet, {x: -width * .95, y: width * .36, rotateY: 0, rotate: -9})
      .to(jet, {x: 0, y: 0, opacity: 1, rotate: 0, scale: 1, duration: 1.25, ease: "power3.out"});
  }

  return (
    <div className="flight" ref={flight}>
      <svg viewBox="0 0 300 140" fill="none" className="trail" aria-hidden="true">
        <path d="M5 126C58 134 163 118 152 72C141 31 80 77 132 94C164 105 222 75 251 39"
          stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 7" />
      </svg>
      <button type="button" className="fly" onClick={fly} aria-label="Fly the paper plane">
        <Plane />
      </button>
    </div>
  );
}

function Birds() {
  return (
    <svg className="birds" viewBox="0 0 180 100" aria-hidden="true">
      {[[8, 56, .56, 10], [44, 32, .92, -13], [80, 52, .62, -4], [92, 18, .5, 22],
        [130, 42, .8, -18], [157, 67, .48, 12], [56, 78, .46, -6]].map(([x, y, s, a]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
          <path fill="currentColor" d="M0 0Q8 1 12 6Q17 .5 27 1Q17 3 13 9H11Q9 5 0 0" />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);
  const name = scenes[scene];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = hero.current!;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(root);
      const entrance = gsap.timeline({defaults: {ease: "power3.out", duration: .95}});
      entrance.from(select(".intro-part"), {y: 26, opacity: 0, stagger: .075, clearProps: "transform,opacity"})
        .from(select(".portrait"), {yPercent: 6, scale: .965, opacity: 0, clearProps: "transform,opacity"}, 0)
        .from(select(".flight"), {y: 24, x: -45, opacity: 0, clearProps: "transform,opacity"}, .35)
        .from(select(".underline"), {scaleX: 0, transformOrigin: "left", duration: .65}, .68);

      const depth = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: .6 },
        defaults: {ease: "none"},
      });
      depth.to(select(".panorama"), {yPercent: 27}, 0)
        .to(select(".figure"), {yPercent: 9}, 0)
        .to(select(".flight-box"), {yPercent: -14, xPercent: 6}, 0)
        .to(select(".intro"), {yPercent: -10, opacity: .15}, 0);
      const drift = gsap.timeline({repeat: -1, yoyo: true, defaults: {ease: "sine.inOut"}});
      drift.to(select(".plane"), {y: -9, rotateX: 22, rotateY: -9, rotation: -5, duration: 3.4, repeat: 3, yoyo: true}, 0)
        .to(select(".birds"), {x: -48, y: -18, duration: 13.6}, 0);

      const observer = new IntersectionObserver(([entry]) => drift.paused(!entry.isIntersecting));
      observer.observe(root);
      const pan = gsap.quickTo(select(".landscape")[0], "x", {duration: 1.3, ease: "power2.out"});
      const person = gsap.quickTo(select(".portrait")[0], "x", {duration: .95, ease: "power2.out"});
      const paper = gsap.quickTo(select(".flight")[0], "x", {duration: 1.1, ease: "power2.out"});
      const steer = (axis: number) => { pan(axis * -10); person(axis * 8); paper(axis * 16); };
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === "mouse") steer(event.clientX / root.clientWidth * 2 - 1);
      };
      const center = () => steer(0);
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", center);
      return () => {
        observer.disconnect();
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", center);
      };
    });
    return () => motion.revert();
  }, []);

  function changeScene(delta: number) {
    setScene(current => (current + delta + scenes.length) % scenes.length);
  }

  return (
    <section id="top" className="hero" data-scene={name} ref={hero} aria-label="Introduction">
      <div className="panorama" aria-hidden="true">
        <div className="landscape">
          {scenes.map((item, index) => (
            <Image key={item} className={item === name ? "active-scene" : ""}
              src={`/${item.toLowerCase()}.png`} fill alt="" sizes="100vw"
              fetchPriority={index === 0 ? "high" : "low"} loading={index === 0 ? "eager" : "lazy"} />
          ))}
        </div>
        <Birds />
      </div>

      <Navigation />
      <div className="wrap stage">
        <div className="intro">
          <div className="availability intro-part"><i />Available for freelance</div>
          <h1><span className="intro-part">Saurav</span>{" "}<span className="intro-part">Singh Rana<span className="period">.</span></span></h1>
          <p className="role intro-part">
            IT Manager <span>&amp;</span> <span className="freelancer">Freelancer
              <svg className="underline" viewBox="0 0 177 14" aria-hidden="true">
                <path d="M1 10C43 2 123 0 176 5C144 5 92 7 64 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </p>
          <div className="intro-action intro-part">
            <a className="pill" href="#expertise">Explore my work <Arrow direction="in" /></a>
          </div>
        </div>
        <div className="flight-box"><Airplane /></div>
        <div className="figure">
          <Image src="/saurav-mountain.png" className="portrait" width={1156} height={1360}
            alt="Saurav Singh Rana" loading="eager" fetchPriority="high"
            sizes="(max-width: 720px) 96vw, 50vw" />
        </div>
      </div>
      <div className="hero-bottom wrap">
        <a className="scroll-link" href="#about"><span className="mouse"><i /></span> Scroll to explore</a>
        <div className="scene-switch" role="group" aria-label="Change mountain scene">
          <span className="scene-label" aria-live="polite" aria-atomic="true"><LightIcon name={name} />{name}</span>
          <button aria-label="Previous scene" onClick={() => changeScene(-1)}><Arrow direction="left" /></button>
          <button aria-label="Next scene" onClick={() => changeScene(1)}><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
