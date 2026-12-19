"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { Arrow, LightIcon } from "./icons";

const code = [
  <><b>const</b> [dark, setDark] = <i>useState</i>(false)</>,
  <><b>function</b> <i>toggleTheme</i>() {"{"}</>,
  <>  <i>setDark</i>(current =&gt; !current)</>,
  <>{"}"}</>,
  <><b>return</b> &lt;<i>button</i> onClick={"{toggleTheme}"}&gt;</>,
  <>  {"{dark ? "}<em>&quot;Night&quot;</em> : <em>&quot;Day&quot;</em>{"}"}</>,
  <>&lt;/<i>button</i>&gt;</>,
];

function WindowBar({ title }: {title: string}) {
  return <div className="window-bar"><i /><i /><i /><span>{title}</span></div>;
}

function Web() {
  const [dark, setDark] = useState(false);
  return (
    <div className="editor mock-window">
      <WindowBar title="ThemeSwitch.tsx" />
      <div className="source" aria-hidden="true">
        {code.map((line, index) => (
          <div key={index}><span>{index + 1}</span><code>{line}</code></div>
        ))}
      </div>
      <div className={dark ? "result dark" : "result"}>
        <span>Preview</span>
        <button onClick={() => setDark(!dark)} aria-label="Toggle demo theme" aria-pressed={dark}>
          <LightIcon name={dark ? "Midnight" : "Daylight"} />{dark ? "Night" : "Day"}
        </button>
      </div>
    </div>
  );
}

const tasks = ["Plan the sprint", "Review screens", "Test on mobile", "Ship the update"];

function Mobile() {
  const [checked, setChecked] = useState([true, true, false, false]);
  const progress = 100 * checked.filter(Boolean).length / tasks.length;
  return (
    <div className="phone">
      <div className="status-bar">9:41 <span /><b>5G ▰</b></div>
      <h4>Today</h4>
      <div className="completion">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="41" />
          <circle className="arc" cx="50" cy="50" r="41" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - progress} />
        </svg>
        <strong aria-live="polite">{progress}%</strong>
      </div>
      {tasks.map((task, index) => (
        <button key={task} aria-pressed={checked[index]}
          onClick={() => setChecked(prev => prev.map((done, i) => index === i ? !done : done))}>
          <span aria-hidden="true">{checked[index] && "✓"}</span>{task}
        </button>
      ))}
    </div>
  );
}

const files = [
  {name: "Design files", size: 24},
  {name: "Release notes", size: 2},
  {name: "App builds", size: 82},
  {name: "Screenshots", size: 12},
];

function Desktop() {
  const [bySize, setBySize] = useState(false);
  const sorted = [...files].sort((a, b) => bySize ? b.size - a.size : a.name.localeCompare(b.name));
  return (
    <div className="finder mock-window">
      <WindowBar title="Workspace" />
      <div className="sort">
        <h4>Folders</h4>
        <button onClick={() => setBySize(!bySize)}>Sort by {bySize ? "name" : "size"} <Arrow direction="down" /></button>
      </div>
      <div className="file-list">
        {sorted.map(({name, size}) => (
          <div key={name}>
            <svg viewBox="0 0 32 26" width="26" aria-hidden="true">
              <path d="M0 3a3 3 0 0 1 3-3h8l5 4h13a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" fill="#cb4817"/>
              <rect y="7" width="32" height="19" rx="3" fill="#ff8247"/>
            </svg>
            {name}<span>{size} MB</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const steps = ["Scope agreed", "Build ready", "Testing complete", "Released"];

function Release() {
  const [step, setStep] = useState(1);
  return (
    <div className="release mock-window">
      <WindowBar title="Project delivery" />
      <h4>Product release</h4>
      <ol aria-live="polite">
        {steps.map((text, i) => (
          <li key={text} data-done={step > i}><span>{step > i ? "✓" : i + 1}</span>{text}</li>
        ))}
      </ol>
      <button className="pill" onClick={() => setStep((step + 1) % (steps.length + 1))}>
        {step === steps.length ? "Start again" : "Complete next step"} <Arrow />
      </button>
    </div>
  );
}

const services = [
  {title: "Web development", description: "I build responsive websites and web apps. Try the theme switch in the preview.", Demo: Web},
  {title: "Mobile apps", description: "I design mobile workflows around everyday tasks. Check off an item to update the progress ring.", Demo: Mobile},
  {title: "Desktop software", description: "I build tools for work that stays on a computer. Sort the folders by size or name.", Demo: Desktop},
  {title: "IT management", description: "I coordinate teams from planning through release. Step through a sample launch.", Demo: Release},
];

export default function Expertise() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const { Demo, title } = services[active];

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const node = panel.current!;
      const demo = node.querySelector(".demo")!;
      gsap.from(demo, {y: 28, rotateY: -25, rotateX: 9, duration: .8, ease: "power3.out", clearProps: "transform"});
      const loop = gsap.timeline({repeat: -1, repeatDelay: 2.8});
      const lines = node.querySelectorAll("code");
      if (lines.length) {
        loop.from(lines, {clipPath: "inset(0 100% 0 0)", duration: .7, stagger: .7, ease: "steps(28)"});
      } else {
        gsap.from(node.querySelectorAll(".file-list > div, .phone button, .release li"), {opacity: 0, x: 18, stagger: .08, duration: .45});
      }
      const tilt = gsap.quickTo(demo, "rotationY", {duration: .85, ease: "power2.out"});
      const nod = gsap.quickTo(demo, "rotationX", {duration: .85, ease: "power2.out"});
      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        const box = node.getBoundingClientRect();
        tilt(((event.clientX - box.left) / box.width - .5) * 18);
        nod(((event.clientY - box.top) / box.height - .5) * -12);
      }
      function reset() { tilt(0); nod(0); }
      const observer = new IntersectionObserver(([entry]) => loop.paused(!entry.isIntersecting));
      observer.observe(node);
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerleave", reset);
      return () => {
        observer.disconnect();
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerleave", reset);
      };
    });
    return () => motion.revert();
  }, [active]);

  return (
    <section id="expertise" className="wrap work" aria-labelledby="work-heading">
      <div>
        <p className="kicker">Expertise</p>
        <h2 id="work-heading">What I do<span className="period">.</span></h2>
        <div className="services">
          {services.map((service, i) => (
            <div key={service.title}>
              <button onClick={() => setActive(i)} aria-pressed={active === i} aria-controls="preview">
                <span>0{i + 1}</span> {service.title} <Arrow direction={active === i ? "right" : "out"} />
              </button>
              {active === i && <p>{service.description}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="showcase" id="preview" ref={panel} role="region" aria-label={`${title} demo`}>
        <Image className="wallpaper" src="/sunrise.png" alt="" sizes="(max-width: 820px) 100vw, 50vw" fill />
        <div className="demo" key={title}><Demo /></div>
      </div>
    </section>
  );
}
