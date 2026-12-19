import Hero from "./hero";
import About from "./about";
import Expertise from "./expertise";
import Contact from "./contact";

const companies = [
  "Restore Health Services Private Limited",
  "Flentis Private Limited",
  "Al Maha Foods International Pvt Ltd",
  "Sikka Group",
  "Unitech Heights",
  "Amrapali Zodiac",
  "Pink Healthcare Pvt Ltd",
  "Bharat Rozgaar",
];

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <div className="lower">
        <Expertise />
        <section className="wrap experience" id="journey" aria-labelledby="journey-heading">
          <p className="kicker">Experience</p>
          <h2 id="journey-heading">Teams I’ve worked with<span className="period">.</span></h2>
          <ol>
            {companies.map((company, i) => (
              <li key={company}>
                <span aria-hidden="true">0{i + 1}</span>
                {company}
              </li>
            ))}
          </ol>
        </section>
      </div>
      <Contact />
    </main>
  );
}
