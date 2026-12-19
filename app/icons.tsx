export function Arrow({ direction = "right" }: { direction?: "up" | "right" | "left" | "down" | "out" | "in" }) {
  return (
    <svg aria-hidden="true" className={`arrow ${direction}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Saurav Singh Rana, home">
      SR<span>.</span>
    </a>
  );
}

export function Plane() {
  return (
    <svg className="plane" aria-hidden="true" viewBox="0 0 120 88" fill="none">
      <path d="M1 26 118 3 38 47Z" fill="#ff9758" />
      <path d="m38 47 80-44-74 78Z" fill="#ae3214" />
      <path d="M44 81 54 54 118 3Z" fill="#db4213" />
      <path d="M44 81 83 57 54 54Z" fill="#912a13" />
      <path d="M54 54 118 3 93 83Z" fill="#ff5b1c" />
      <path d="M1 26 118 3 38 47Z" fill="url(#paper)" />
      <path d="M54 54 118 3 93 83Z" fill="url(#paper)" />
      <defs>
        <linearGradient id="paper" x1="109" y1="0" x2="75" y2="79" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".4" />
          <stop offset=".6" stopColor="#ffbd3b" stopOpacity="0" />
          <stop offset="1" stopColor="#c12808" stopOpacity=".24" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LightIcon({ name }: { name: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "Sunrise" ? (
        <path d="M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 8V3m-3 3 3-3 3 3M3 9l2 2m14 0 2-2M2 14h1m18 0h1"/>
      ) : name === "Daylight" ? (
        <><circle cx="12" cy="12" r="5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
      ) : (
        <path d="M21 14a9 9 0 0 1-11-11 9.1 9.1 0 1 0 11 11ZM17 2v6m-3-3h6" />
      )}
    </svg>
  );
}
