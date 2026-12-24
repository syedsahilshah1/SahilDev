import React, { useState, useMemo } from "react";
import { ExternalLink, Search, Star, Filter, Code } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import "./App.css";

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const GITHUB_PROFILE_URL = "https://github.com/syedsahilshah1";

const projectsData = [
  {
    name: "Faisal Hills Islamabad Portal",
    category: "fullstack",
    featured: true,
    badge: "Real Estate",
    image: "/projects/faisal-hills.webp",
    description: "Faisal Hills is a real estate website for booking plots and getting information about the society.",
    caseStudy: {
      summary: "A public-facing property portal that brings society information and plot-booking details together for prospective buyers.",
      details: [
        "The site is organized around two visitor needs: learning about the society and exploring the plot booking process.",
        "The listed stack is Next.js, TypeScript, Laravel, and MySQL."
      ]
    },
    tags: ["Next Js", "Typescript", "Laravel", "Mysql"],
    link: "https://faisalhillsislamabadfh.com/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Faisal Town Phase 2",
    category: "fullstack",
    featured: true,
    badge: "Real Estate",
    image: "/projects/faisal-town-phase-2.jpg",
    description: "Real estate information portal for Faisal Town Phase 2, featuring project blocks, plot prices, master plan, and booking details.",
    caseStudy: {
      summary: "A public-facing property portal presenting key Faisal Town Phase 2 project information for prospective buyers.",
      details: [
        "Visitors can explore project blocks, plot prices, master plan information, and booking details.",
        "The project is built with Next.js, Laravel, and MySQL."
      ]
    },
    tags: ["Next.js", "Laravel", "MySQL", "Real Estate"],
    link: "https://www.faisaltownphase2.org.pk/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Faisal Heights Islamabad",
    category: "fullstack",
    featured: true,
    badge: "Real Estate",
    image: "/projects/faisal-heights-2.webp",
    description: "Official real estate portal for Faisal Heights luxury apartments in Block D, Faisal Hills Islamabad featuring unit comparisons, floor rates, and 6-year payment plans.",
    caseStudy: {
      summary: "An apartment information portal for visitors comparing units and reviewing pricing details.",
      details: [
        "The published project scope includes apartment unit comparisons, floor rates, and six-year payment plans.",
        "These details give visitors the information needed to compare available options in one place."
      ]
    },
    tags: ["Real Estate", "Booking Portal", "Responsive Web", "UI/UX"],
    link: "https://faisalheights2.com/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Saffron City Islamabad",
    category: "fullstack",
    featured: true,
    badge: "Real Estate",
    image: "/projects/saffron-city.webp",
    description: "Official real estate portal for Saffron City Islamabad & Rawalpindi featuring residential and commercial plot details, payment plans, and project updates.",
    caseStudy: {
      summary: "A real estate portal presenting residential and commercial plot information alongside payment details and project updates.",
      details: [
        "The content covers both residential and commercial options, helping visitors find the information relevant to their interest.",
        "Payment plans and updates are included as part of the project information."
      ]
    },
    tags: ["Real Estate", "Web Portal", "Payment Plans", "Responsive UI"],
    link: "https://saffroncity.org/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Job Portal (Jobs Daily PK)",
    category: "fullstack",
    featured: true,
    badge: "Live Product",
    image: "/projects/jobs-daily-pk.webp",
    description: "Full-fledged recruitment and career portal connecting job seekers with employers featuring resume uploads and job alerts.",
    caseStudy: {
      summary: "A recruitment portal connecting job seekers and employers through job discovery and application-related features.",
      details: [
        "The listed features include resume uploads and job alerts, supporting candidates as they look for relevant openings.",
        "The project is built with Laravel, PHP, MySQL, and Bootstrap."
      ]
    },
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://jobsdaily.pk/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "SahilDev HRM System",
    category: "saas",
    featured: true,
    badge: "SaaS App",
    image: "/projects/sahildev-hrm.webp",
    description: "Human Resource Management system for tracking employee attendance, payroll processing, leave requests, and performance metrics.",
    caseStudy: {
      summary: "An HR management system that brings common employee administration tasks into one application.",
      details: [
        "The listed scope covers attendance tracking, payroll processing, leave requests, and performance metrics.",
        "The portfolio lists React, Firebase, and Tailwind CSS for this project."
      ]
    },
    tags: ["React", "Firebase", "Tailwind CSS"],
    link: "https://sahil-dev-hrm.vercel.app/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "AI Health Care Navigator",
    category: "ai",
    featured: true,
    badge: "AI Medical",
    image: "/projects/ai-healthcare.webp",
    description: "AI-based healthcare navigation tool for initial symptom assessment and doctor recommendation in Pakistan.",
    caseStudy: {
      summary: "A healthcare navigation prototype designed to guide users from an initial symptom assessment toward a doctor recommendation.",
      details: [
        "The project is an informational navigation tool, not a medical diagnosis or substitute for professional care.",
        "The listed implementation uses React, an AI integration, Tailwind CSS, and Vite."
      ]
    },
    tags: ["React", "AI Integration", "Tailwind", "Vite"],
    link: "https://aihealthnavigate.lovable.app/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Smart AI Application",
    category: "ai",
    featured: false,
    badge: "AI Tool",
    image: "/projects/smart-ai-app.webp",
    description: "Multi-utility AI web application providing smart assistant solutions, text processing, and interactive AI responses.",
    caseStudy: {
      summary: "A browser-based collection of AI utilities for assistant-style interactions and text processing.",
      details: [
        "The project combines multiple utilities in one application rather than focusing on a single text task.",
        "The listed stack includes React, the OpenAI API, Vite, and CSS."
      ]
    },
    tags: ["React", "OpenAI API", "Vite", "CSS3"],
    link: "https://smartai-hx1y.vercel.app/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Rescue 1122 Kohat Division",
    category: "saas",
    featured: true,
    badge: "Innovative Design Co.",
    image: "/projects/rescue-1122.webp",
    description: "Emergency dispatch and station management dashboard prototype developed at Innovative Design Company for Rescue 1122 Kohat Division operations.",
    caseStudy: {
      summary: "A prototype operations dashboard for emergency dispatch and station management in the Rescue 1122 Kohat Division context.",
      details: [
        "The described scope includes real-time tracking for dispatch monitoring and analytics widgets for station incident management.",
        "The portfolio lists React, Firebase, analytics, and Leaflet maps among the technologies used."
      ]
    },
    tags: ["React", "Firebase", "Analytics", "Leaflet Maps"],
    link: "https://rescue-1122-kohat-division-prototyp.vercel.app/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "Student Record Management (SRMS)",
    category: "saas",
    featured: false,
    badge: "Education",
    image: "/projects/srms.webp",
    description: "Comprehensive Web Application for academic institutions to manage student enrollment, course grading, and transcripts.",
    caseStudy: {
      summary: "A student record management application for organizing enrollment and academic records.",
      details: [
        "The described workflows include student enrollment, course grading, and transcript management.",
        "The project is listed as using React, Vite, Firebase, and CSS Modules."
      ]
    },
    tags: ["React", "Vite", "Firebase", "CSS Modules"],
    link: "https://student-record-management-system-iota.vercel.app/",
    github: GITHUB_PROFILE_URL
  },
  {
    name: "POS-Mart (Retail Point of Sale)",
    category: "saas",
    featured: false,
    badge: "Business SaaS",
    image: "/projects/pos-mart.webp",
    description: "Point of Sale retail management software for barcode scanning, receipt generation, and inventory ledger tracking.",
    caseStudy: {
      summary: "A retail point-of-sale application centered on checkout and inventory record keeping.",
      details: [
        "The described features include barcode scanning, receipt generation, and an inventory ledger.",
        "The portfolio lists PHP, Laravel, MySQL, and JavaScript for the project."
      ]
    },
    tags: ["PHP", "Laravel", "MySQL", "JavaScript"],
    link: GITHUB_PROFILE_URL,
    github: GITHUB_PROFILE_URL
  }
];

const MAX_VISIBLE_TAGS = 4;

const ProjectTags = ({ tags }) => {
  const [expanded, setExpanded] = useState(false);
  const hasMore = tags.length > MAX_VISIBLE_TAGS;
  const visibleTags = expanded || !hasMore ? tags : tags.slice(0, MAX_VISIBLE_TAGS);

  return (
    <div className="project-tags-list">
      {visibleTags.map((tag) => (
        <span key={tag} className="tech-tag">
          {tag}
        </span>
      ))}
      {hasMore && (
        <button
          type="button"
          className="tech-tag tech-tag-more"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Show less" : `+${tags.length - MAX_VISIBLE_TAGS} more`}
        </button>
      )}
    </div>
  );
};

const ProjectPreview = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-preview-wrapper"
        aria-label={`Open ${project.name}`}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="project-preview-img"
          loading="lazy"
          decoding="async"
          width="960"
          height="600"
          onError={() => setImgFailed(true)}
        />
        <span className="project-preview-overlay">
          <span>Open Project</span>
          <ExternalLink size={14} />
        </span>
      </a>
    );
  }

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-preview-wrapper project-preview-placeholder"
      aria-label={`Open ${project.name}`}
    >
      <div className="project-preview-placeholder-inner">
        <span className="project-preview-icon-badge">
          <Code size={22} />
        </span>
        <span className="project-preview-placeholder-title">{project.name}</span>
        <span className="project-preview-placeholder-sub">
          {project.badge || "Project Preview"}
        </span>
      </div>
    </a>
  );
};

const categoryFilters = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "⭐ Featured Work" },
  { id: "fullstack", label: "Full Stack & Web" },
  { id: "ai", label: "AI & Innovation" },
  { id: "saas", label: "SaaS & Systems" },
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      let matchesCategory = true;
      if (selectedCategory === "featured") {
        matchesCategory = project.featured;
      } else if (selectedCategory !== "all") {
        matchesCategory = project.category === selectedCategory;
      }

      const query = searchQuery.toLowerCase().trim();
      let matchesSearch = true;
      if (query) {
        matchesSearch =
          project.name.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.toLowerCase().includes(query));
      }

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="section-padding">
      <ScrollReveal direction="up" duration={0.6} className="section-header">
        <span className="section-subtitle-badge">SyedDev Portfolio & Case Studies</span>
        <h2 className="section-title">Featured Engineering Work</h2>
        <p className="section-intro">
          Explore production platforms, AI integrations, and full-stack solutions engineered by SyedDev Software Solutions.
        </p>
      </ScrollReveal>

      <ScrollReveal direction="up" duration={0.5} delay={0.1} className="projects-controls-container">
        <div className="search-bar-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by project name, tech (React, Laravel, AI)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="project-search-input"
          />
          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              ✕
            </button>
          )}
        </div>

        <div className="category-filters-wrapper">
          {categoryFilters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-chip ${selectedCategory === filter.id ? "active" : ""}`}
              onClick={() => setSelectedCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className="projects-grid-modern">
        {filteredProjects.map((proj, idx) => (
          <ScrollReveal
            key={proj.name}
            direction="up"
            duration={0.5}
            delay={0.06 * (idx % 6)}
          >
            <div className={`project-card-modern ${proj.featured ? "is-featured" : ""}`}>
              <ProjectPreview project={proj} />

              <div className="card-top-bar">
                <span className="project-badge">{proj.badge || "Project"}</span>
                {proj.featured && (
                  <span className="featured-star" title="Featured Highlight">
                    <Star size={14} fill="#F59E0B" color="#F59E0B" /> Featured
                  </span>
                )}
              </div>

              <h3 className="project-title">{proj.name}</h3>
              <p className="project-description">{proj.description}</p>

              <details className="project-case-study">
                <summary>Project overview</summary>
                <div className="project-case-study-content">
                  <p>{proj.caseStudy.summary}</p>
                  <ul>
                    {proj.caseStudy.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </details>

              <ProjectTags tags={proj.tags} />

              <div className="project-card-footer">
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card-link demo-link"
                  aria-label={`Live Demo of ${proj.name}`}
                  title={`Live Demo of ${proj.name}`}
                >
                  <span>Live Demo / App</span>
                  <ExternalLink size={15} />
                </a>

                <a
                  href={proj.github || GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card-link github-link"
                  aria-label={`Private Code — Visit GitHub profile for ${proj.name}`}
                  title="Private Code — Visit GitHub Profile"
                >
                  <GithubIcon size={16} />
                  <span>Private Code</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="no-projects-found">
          <p>No projects match your filter search query "{searchQuery}".</p>
          <button
            onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
            className="btn-reset-filters"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
