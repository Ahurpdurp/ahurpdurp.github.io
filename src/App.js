import "./index.css";

import Selfie from "./images/selfie2.jpg";
import cat1 from "./images/cat1.jpg";
import cat2 from "./images/cat2.jpg";
import cat3 from "./images/cat3.jpg";
import cat4 from "./images/cat4.jpg";
import cat5 from "./images/cat5.jpg";
import resume from "./Paul Wu Resume.pdf";

const skills = [
  "React",
  "Node.js",
  "Javascript",
  "Vue",
  "HTML, CSS, jQuery",
  "C# / .NET / .NET Core",
  "Python / Django",
  "SQL",
  "Rust (learning)",
];

const hobbies = [
  "Code (current project is a React based card game - can demo upon request)",
  "Write music",
  "Play videogames, mainly League of Legends, Valorant and any Mario and/or Legend of Zelda game",
  <>
    Run my side business @{" "}
    <a href="https://www.flyingfishweb.com/" target="_blank" rel="noreferrer">
      flyingfishweb.com
    </a>
  </>,
  "Go to the gym so I can justify sitting on a chair all day",
];

const favorites = [
  ["Movies", "The Matrix, The Godfather, Everything Everywhere All At Once, Ocean's 11, Inception"],
  ["Food", "Crawfish"],
  ["Videogame", "The Legend of Zelda: The Wind Waker"],
  ["Book", "The Hitchhiker's Guide to the Galaxy"],
  ["TV shows", "Community, The Office, and Always Sunny"],
];

const cats = [cat1, cat2, cat3, cat4, cat5];

function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-text">
          <p className="kicker">Portfolio &amp; assorted facts, vol. 2026</p>
          <h1>
            Paul <span>Wu</span>
          </h1>
          <p className="role">
            Senior Software Engineer at J.P. Morgan Chase,{" "}
            <span className="line">working from Houston, Texas.</span>
          </p>
        </div>

        <figure className="polaroid hero-photo">
          <span className="tape" aria-hidden="true" />
          <img src={Selfie} alt="Paul Wu with his cat Sophia" />
        </figure>
      </header>

      <main>
        <section className="intro">
          <p className="lede">
            Hello! I've been a software engineer since I graduated from Rice
            University in 2017. Since then, I've worked at multiple companies
            and learned a bunch along the way. I'm currently focused on the
            frontend at my current role doing a lot of React stuff, but I've
            worked full stack with various technologies in previous roles.
          </p>
          <p className="links">
            Grab my{" "}
            <a href={resume} download target="_blank" rel="noreferrer">
              resume (PDF)
            </a>
            , find me on{" "}
            <a href="https://www.linkedin.com/in/paul-wu/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            , or email me at{" "}
            <a href="mailto:j.paul.wu@gmail.com">j.paul.wu@gmail.com</a>.
          </p>
        </section>

        <section>
          <h2>
            <span className="num">01</span> Things I build with
          </h2>
          <p className="skills">
            {skills.map((s, i) => (
              <span key={s}>
                {s}
                {i < skills.length - 1 && <span className="sep"> / </span>}
              </span>
            ))}
          </p>
        </section>

        <section>
          <h2>
            <span className="num">02</span> What I do in my free time
          </h2>
          <ol className="hobbies">
            {hobbies.map((h, i) => (
              <li key={i}>
                <span>{h}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>
            <span className="num">03</span> A few favorites
          </h2>
          <dl className="menu">
            {favorites.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>
            <span className="num">04</span> Bonus pictures of Sophia!
          </h2>
          <div className="gallery">
            {cats.map((src, i) => (
              <figure className="polaroid" key={src}>
                <img src={src} alt={`Sophia the cat (${i + 1} of ${cats.length})`} loading="lazy" />
                <figcaption>no. {i + 1}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Paul Wu</span>
        <span>Thanks for stopping by.</span>
      </footer>
    </div>
  );
}

export default App;
