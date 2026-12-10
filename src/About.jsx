import React from "react";
import { GraduationCap, Code, Cpu, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import "./App.css";

const highlightCards = [
  {
    icon: <GraduationCap size={28} />,
    title: "BS Software Engineering Degree",
    description: "Formally trained software engineer with expertise in Object-Oriented Programming (OOP), Data Structures, Database Systems, Web Engineering, and software architecture patterns."
  },
  {
    icon: <Code size={28} />,
    title: "Full-Stack Web Development",
    description: "My project work includes React, Next.js, PHP, Laravel, MySQL, and Firebase across responsive interfaces and web application backends."
  },
  {
    icon: <Cpu size={28} />,
    title: "Selected Project Work",
    description: "The portfolio includes real estate portals, recruitment and record-management tools, business systems, and AI application prototypes."
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Clean Code & Engineering Standards",
    description: "Committed to writing maintainable, well-documented code following software design patterns, SOLID principles, and modern web accessibility standards."
  }
];

const About = () => (
  <section id="about" className="section-padding">
    <ScrollReveal direction="up" duration={0.6} className="section-header">
      <span className="section-subtitle-badge">About my work</span>
      <h2 className="section-title" style={{ fontSize: "2.8rem", lineHeight: "1.15", letterSpacing: "-0.02em" }}>
        Inspired by Great Design,<br />
        <span className="hero-highlight">Fueled by Modern Tools</span>
      </h2>
      <p className="section-intro" style={{ maxWidth: "680px", margin: "1rem auto 0", fontSize: "1.05rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
        I build and maintain web applications, with a focus on clear interfaces, practical workflows, and reliable implementation.
      </p>
    </ScrollReveal>

    <div className="about-content-grid">
      <ScrollReveal direction="left" duration={0.6} delay={0.1} className="about-bio-card">
        <h3>Hello, I'm Syed Sahil Shah</h3>
        <p className="bio-paragraph">
          I studied Software Engineering and work on full-stack web applications. My projects use technologies including <strong>React</strong>, <strong>Next.js</strong>, <strong>PHP</strong>, <strong>Laravel</strong>, <strong>MySQL</strong>, and <strong>Firebase</strong>.
        </p>
        <p className="bio-paragraph">
          This portfolio documents selected work, the purpose of each project, and the technologies listed for it. Visit the <a href="#projects" style={{ color: "var(--accent, #818cf8)", textDecoration: "underline" }}>project overviews</a> to see more detail, or use the <a href="#contact" style={{ color: "var(--accent, #818cf8)", textDecoration: "underline" }}>contact section</a> to get in touch.
        </p>
        
        <div className="about-quick-tags">
          <span className="bio-tag">Full-stack development</span>
          <span className="bio-tag">Pakistan</span>
          <span className="bio-tag">Software Engineering</span>
          <span className="bio-tag">React · Next.js · Laravel · Firebase</span>
        </div>
      </ScrollReveal>

      <div className="about-highlights-grid">
        {highlightCards.map((card, idx) => (
          <ScrollReveal 
            key={idx} 
            direction="right" 
            duration={0.5} 
            delay={0.1 + idx * 0.1}
          >
            <div className="highlight-card">
              <div className="highlight-icon-wrapper">
                {card.icon}
              </div>
              <div className="highlight-info">
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
