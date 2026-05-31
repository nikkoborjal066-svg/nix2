"use client";

import { useEffect } from "react";

export default function Page() {

  useEffect(() => {

    /* SMOOTH SCROLL */
    document.querySelectorAll("nav a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    /* TYPING EFFECT */
    const text = "My Portfolio Showcase";
    const el = document.querySelector("#title");

    let i = 0;
    function type() {
      if (!el) return;
      if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 80);
      }
    }
    type();

    /* PARTICLES */
    function createParticle() {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 5000);
    }

    const interval = setInterval(createParticle, 600);
    return () => clearInterval(interval);

  }, []);

  return (
    <main>

      {/* STYLE */}
      <style jsx global>{`
        body {
          margin: 0;
          font-family: Arial;
          background: linear-gradient(135deg,#020617,#0F172A);
          color: white;
          overflow-x: hidden;
        }

        nav {
          position: fixed;
          top: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 15px 30px;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(10px);
          z-index: 1000;
        }

        nav a {
          color: white;
          margin-left: 15px;
          text-decoration: none;
        }

        nav a:hover {
          color: #38BDF8;
        }

        section {
          padding: 100px 20px;
          min-height: 100vh;
        }

        #hero {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        #title {
          font-size: 40px;
        }

        .btn {
          padding: 10px 20px;
          background: #38BDF8;
          color: black;
          border-radius: 6px;
          text-decoration: none;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(200px,1fr));
          gap: 20px;
        }

        .card {
          background: #1E293B;
          padding: 20px;
          border-radius: 10px;
        }

        /* ABOUT */
        .about-card {
          max-width: 900px;
          margin: auto;
          background: #1E293B;
          padding: 30px;
          border-radius: 12px;
        }

        .name {
          text-align: center;
          color: #38BDF8;
          margin-bottom: 20px;
        }

        .contact-box {
          text-align: center;
          margin-bottom: 20px;
          color: #CBD5E1;
        }

        .about-section {
          margin-top: 20px;
        }

        .about-section h4 {
          color: #38BDF8;
          margin-bottom: 10px;
        }

        .education-item {
          background: #0F172A;
          padding: 15px;
          margin-top: 10px;
          border-left: 4px solid #38BDF8;
          border-radius: 6px;
        }

        .education-item:hover {
          transform: translateX(5px);
          transition: 0.3s;
        }

        /* PARTICLES */
        .particle {
          position: absolute;
          top: -10px;
          width: 4px;
          height: 4px;
          background: #38BDF8;
          border-radius: 50%;
          animation: fall linear forwards;
        }

        @keyframes fall {
          to {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div><b>My Portfolio</b></div>
        <div>
          <a href="#hero">Home</a>
          <a href="#skills">Skills</a>
          <a href="#achievements">Achievements</a>
          <a href="#Resume">Resume</a>
          
        </div>
      </nav>

      {/* HERO */}
      <section id="hero">
        <h1 id="title"></h1>
        <p>Developer | Student | Designer</p>
        <a className="btn" href="#Resume">Explore About Me</a>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <h2>Skills</h2>
        <div className="grid">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">Next.js</div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements">
        <h2>Achievements</h2>
        <div className="grid">
          <div className="card">Dean’s Lister</div>
          <div className="card">Best Capstone Project</div>
          <div className="card">Coding Contest Participant</div>
        </div>
      </section>

      {/* ABOUT (YOUR FULL CONTENT) */}
      <section id="Resume">
        <h2>Resume</h2>

        <div className="about-card">

          <h3 className="name">Nikko Reyes, Borjal</h3>

          <div className="contact-box">
            <p><b>Phone:</b> +63 9454578026</p>
            <p><b>Email:</b> nikkoborjal066@gmail.com</p>
          </div>

          <div className="about-section">
            <h4>Career Objective</h4>
            <p>
              To secure a challenging position in software development where I can
              utilize my skills and knowledge to contribute to the success of the organization.
            </p>
          </div>

          <div className="about-section">
            <h4>Education</h4>

            <div className="education-item">
              <h5>Elementary</h5>
              <p>Dolores Elementary School (2012 - 2018)</p>
            </div>

            <div className="education-item">
              <h5>Junior High School</h5>
              <p>Dolores National High School (2018 - 2022)</p>
            </div>

            <div className="education-item">
              <h5>Senior High School</h5>
              <p>Liceo De San Pablo (2022 - 2024)</p>
            </div>

            <div className="education-item">
              <h5>College</h5>
              <p>Pamantasan ng Lungsod ng San Pablo (2026 - Present)</p>
            </div>

          </div>

        </div>
      </section>

    

    </main>
  );
} 