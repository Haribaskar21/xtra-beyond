import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Plus,
  Minus,
  Play,
  Check,
  MoveUpRight,
  HardHat,
  Building2,
  DraftingCompass,
  Wrench,
  Layers3,
  Instagram,
  Linkedin,
  Facebook,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    n: "01",
    name: "The Meridian House",
    type: "Residential",
    place: "Chennai, IN",
    year: "2026",
    img: "photo-1600607687939-ce8a6c25118c",
  },
  {
    n: "02",
    name: "Northline Workspaces",
    type: "Commercial",
    place: "Bengaluru, IN",
    year: "2025",
    img: "photo-1497366754035-f200968a6e72",
  },
  {
    n: "03",
    name: "Coastal Link",
    type: "Infrastructure",
    place: "Pondicherry, IN",
    year: "2025",
    img: "photo-1511818966892-d7d671e672a2",
  },
  {
    n: "04",
    name: "Form & Function",
    type: "Residential",
    place: "Coimbatore, IN",
    year: "2024",
    img: "photo-1600566753086-00f18fb6b3ea",
  },
  {
    n: "05",
    name: "Civic Exchange",
    type: "Commercial",
    place: "Chennai, IN",
    year: "2024",
    img: "photo-1486406146926-c627a92ad1ab",
  },
  {
    n: "06",
    name: "Groundwork 08",
    type: "Infrastructure",
    place: "Hyderabad, IN",
    year: "2023",
    img: "photo-1504307651254-35680f356dfd",
  },
];
const services = [
  {
    num: "01",
    icon: Building2,
    title: "Building & Construction",
    desc: "From first pour to final finish, we deliver considered spaces built around the way people live and work.",
  },
  {
    num: "02",
    icon: DraftingCompass,
    title: "Design & Engineering",
    desc: "Clear thinking, precise drawings and practical engineering turn ambitious ideas into buildable plans.",
  },
  {
    num: "03",
    icon: HardHat,
    title: "Project Management",
    desc: "One accountable team coordinating people, budgets and milestones from start to handover.",
  },
  {
    num: "04",
    icon: Wrench,
    title: "Renovation & Maintenance",
    desc: "Extend the life and value of your assets with careful upgrades and dependable ongoing care.",
  },
];
const steps = [
  [
    "01",
    "Discover",
    "We listen first. Your brief, site conditions and ambitions shape the right approach.",
  ],
  [
    "02",
    "Design",
    "Our team develops a practical plan, clear scope and transparent project estimate.",
  ],
  [
    "03",
    "Build",
    "Skilled teams and disciplined site management bring the design to life safely.",
  ],
  [
    "04",
    "Handover",
    "We inspect every detail, share the documentation and stand behind our work.",
  ],
];
const testimonials = [
  {
    quote:
      "The team brought structure to a complicated brief. Communication was clear, decisions were quick and the finished space feels considered in every detail.",
    name: "Arun Menon",
    role: "Director, Meridian Living",
  },
  {
    quote:
      "A dependable partner from the first site meeting to handover. They treated our schedule and our budget with the same seriousness we did.",
    name: "Priya Raman",
    role: "Operations Lead, Northline",
  },
  {
    quote:
      "What stood out was the transparency. We always knew what was happening on site, what came next and why each decision mattered.",
    name: "Karthik Iyer",
    role: "Founder, Civic Exchange",
  },
];
const photo = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

function App() {
  const [menu, setMenu] = useState(false),
    [filter, setFilter] = useState("All"),
    [openService, setOpenService] = useState(0),
    [step, setStep] = useState(0),
    [testimonial, setTestimonial] = useState(0),
    [sent, setSent] = useState(false),
    [cookie, setCookie] = useState(!localStorage.getItem("xb-cookie")),
    [video, setVideo] = useState(false),
    [openFaq, setOpenFaq] = useState(0);
  const visible = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.type === filter),
    [filter],
  );
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    const watch = (el) => {
      if (el.matches?.(".reveal") && !el.classList.contains("shown"))
        obs.observe(el);
      el.querySelectorAll?.(".reveal:not(.shown)").forEach((node) =>
        obs.observe(node),
      );
    };
    document.querySelectorAll(".reveal").forEach(watch);
    const mutations = new MutationObserver((records) =>
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) watch(node);
        }),
      ),
    );
    mutations.observe(document.querySelector("main"), {
      childList: true,
      subtree: true,
    });
    return () => {
      obs.disconnect();
      mutations.disconnect();
    };
  }, []);
  const closeMenu = () => setMenu(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };
  return (
    <>
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          <span>
            XTRA<span className="brand-sub">CONSTRUCT</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "nav open" : "nav"}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#services" onClick={closeMenu}>
            Expertise
          </a>
          <a href="#work" onClick={closeMenu}>
            Projects
          </a>
          <a href="#process" onClick={closeMenu}>
            Our process
          </a>
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Start a project <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> BUILDING WHAT MATTERS{" "}
              <span className="eyebrow-year">EST. 2008 / INDIA</span>
            </div>
            <h1>
              Built with
              <br />
              <em>purpose.</em>
              <br />
              Made to last<span className="dot">.</span>
            </h1>
            <p className="hero-intro">
              We shape spaces, infrastructure and possibilities through
              thoughtful construction and engineering.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href="#work">
                Explore our work <ArrowUpRight size={17} />
              </a>
              <button className="play-link" onClick={() => setVideo(true)}>
                <span>
                  <Play size={15} fill="currentColor" />
                </span>{" "}
                A different way to build
              </button>
            </div>
            <div className="hero-foot">
              <span>
                SCROLL TO EXPLORE <ArrowDown size={13} />
              </span>
              <span>13° 04' N&nbsp;&nbsp; 80° 16' E</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={photo("photo-1503387762-592deb58ef4e", 1500)}
              alt="Contemporary architectural construction"
            />
            <div className="hero-image-shade" />
            <div className="vertical-note">DESIGN / ENGINEERING / DELIVERY</div>
            <div className="hero-stamp">
              <span>XC</span>
              <small>
                BUILT ON
                <br />
                GOOD THINKING
              </small>
            </div>
            <div className="hero-index">
              <b>01</b>
              <span> / 04</span>
            </div>
          </div>
          <div className="hero-side">XTRA CONSTRUCT — BEYOND THE BLUEPRINT</div>
        </section>
        <section className="ticker" aria-label="Our values">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>
                BUILT ON TRUST <b>✳</b> ENGINEERED FOR TOMORROW <b>✳</b> PEOPLE
                BEFORE PROJECTS <b>✳</b> DETAILS MAKE THE DIFFERENCE <b>✳</b>
              </span>
            ))}
          </div>
        </section>
        <section className="glance section-pad" aria-labelledby="glance-title">
          <div className="section-kicker reveal">
            <span>AT A GLANCE</span>
            <span>THE FOUNDATIONS OF GOOD WORK</span>
          </div>
          <div className="glance-heading reveal">
            <h2 id="glance-title">
              Built around
              <br />
              <em>what matters.</em>
            </h2>
            <p>
              Good construction is more than putting materials together. It is
              planning carefully, working safely and delivering quality that
              lasts.
            </p>
          </div>
          <div className="glance-grid">
            <article className="glance-card reveal">
              <span>01</span>
              <HardHat />
              <h3>Safety first</h3>
              <p>
                Practical site standards that put people and responsible working
                first.
              </p>
            </article>
            <article className="glance-card reveal">
              <span>02</span>
              <DraftingCompass />
              <h3>Sound engineering</h3>
              <p>
                Thoughtful design decisions supported by technical knowledge and
                detail.
              </p>
            </article>
            <article className="glance-card reveal">
              <span>03</span>
              <Building2 />
              <h3>Built to endure</h3>
              <p>
                Reliable materials and workmanship selected for long-term
                performance.
              </p>
            </article>
          </div>
        </section>
        <section className="intro section-pad" id="about">
          <div className="section-kicker reveal">
            <span>01 / WHO WE ARE</span>
            <span>THOUGHTFUL BY DESIGN</span>
          </div>
          <div className="intro-grid">
            <h2 className="reveal">
              The future
              <br />
              doesn't build
              <br />
              <em>itself.</em>
            </h2>
            <div className="intro-right reveal">
              <p className="lead">
                We are a construction company for people who believe the details
                matter as much as the big picture.
              </p>
              <p>
                From complex commercial spaces to places that feel like home,
                XTRA brings design intelligence, technical rigour and a hands-on
                approach to every project. No shortcuts. No surprises. Just work
                we're proud to put our name on.
              </p>
              <a className="text-link" href="#contact">
                Get to know us <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="stats reveal">
            <div>
              <strong>
                18<span>+</span>
              </strong>
              <small>YEARS OF EXPERIENCE</small>
            </div>
            <div>
              <strong>
                120<span>+</span>
              </strong>
              <small>PROJECTS DELIVERED</small>
            </div>
            <div>
              <strong>06</strong>
              <small>CITIES REACHED</small>
            </div>
            <div>
              <strong>
                94<span>%</span>
              </strong>
              <small>CLIENT REFERRALS</small>
            </div>
          </div>
        </section>
        <section className="feature-band">
          <div className="feature-photo">
            <img
              src={photo("photo-1504307651254-35680f356dfd", 1200)}
              alt="Construction professionals at work"
            />
            <span className="photo-label">ON SITE / 06:42 AM</span>
          </div>
          <div className="feature-copy">
            <div className="section-kicker">
              <span>OUR PROMISE</span>
              <span>02 / THE XTRA STANDARD</span>
            </div>
            <h2>
              Good work is
              <br />
              <em>never</em> an accident.
            </h2>
            <p>
              It comes from asking better questions, planning for the unexpected
              and respecting every person who touches a project.
            </p>
            <ul>
              <li>
                <Check /> Clear costs. Honest conversations.
              </li>
              <li>
                <Check /> Safety built into every decision.
              </li>
              <li>
                <Check /> Materials selected to endure.
              </li>
              <li>
                <Check /> One team, start to finish.
              </li>
            </ul>
            <a className="text-link" href="#process">
              How we work <ArrowUpRight size={16} />
            </a>
          </div>
        </section>{" "}
        <section className="work section-pad" id="work">
          <div className="section-kicker reveal">
            <span>03 / SELECTED WORK</span>
            <span>IDEAS MADE TANGIBLE</span>
          </div>
          <div className="work-head reveal">
            <h2>
              Proof is in
              <br />
              <em>the projects.</em>
            </h2>
            <p>
              A selection of spaces and structures shaped by collaboration,
              craft and a healthy respect for the brief.
            </p>
          </div>
          <div className="filters reveal">
            {["All", "Residential", "Commercial", "Infrastructure"].map((f) => (
              <button
                className={filter === f ? "selected" : ""}
                onClick={() => setFilter(f)}
                key={f}
              >
                {f}
                <sup>
                  {f === "All"
                    ? "06"
                    : projects
                        .filter((p) => p.type === f)
                        .length.toString()
                        .padStart(2, "0")}
                </sup>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visible.map((p, i) => (
              <article
                className={
                  "project-card reveal " + (i === 0 ? "project-large" : "")
                }
                key={p.n}
              >
                <a href="#contact" className="project-image">
                  <img src={photo(p.img, 1100)} alt={p.name} />
                  <span className="project-arrow">
                    <ArrowUpRight />
                  </span>
                  <span className="project-number">/{p.n}</span>
                </a>
                <div className="project-meta">
                  <div>
                    <h3>{p.name}</h3>
                    <span>{p.place}</span>
                  </div>
                  <span>
                    {p.type.toUpperCase()} <b>·</b> {p.year}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="work-foot">
            <span>MORE THAN BUILDINGS. A BETTER BUILT ENVIRONMENT.</span>
            <a className="text-link" href="#contact">
              Have a project in mind? <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <section className="process section-pad" id="process">
          <div className="process-left">
            <div className="section-kicker reveal">
              <span>04 / HOW WE WORK</span>
              <span>THE METHOD</span>
            </div>
            <h2 className="reveal">
              A clear path
              <br />
              to <em>great work.</em>
            </h2>
            <p className="reveal">
              Big projects become manageable when every step has a purpose.
              Here's how we get there together.
            </p>
            <div className="process-image reveal">
              <img
                src={photo("photo-1487958449943-2429e8be8625", 1000)}
                alt="Architectural design detail"
              />
              <span>PLAN WITH INTENT. BUILD WITH CARE.</span>
            </div>
          </div>
          <div className="process-right">
            {steps.map((s, i) => (
              <button
                key={s[0]}
                className={"step " + (step === i ? "current" : "")}
                onClick={() => setStep(i)}
              >
                <span className="step-num">{s[0]}</span>
                <span className="step-content">
                  <strong>{s[1]}</strong>
                  {step === i && <small>{s[2]}</small>}
                </span>
                <ArrowUpRight className="step-arrow" />
              </button>
            ))}
          </div>
        </section>
        <section className="quote-band">
          <div className="quote-top">
            <span>05 / THE PEOPLE BEHIND THE PLANS</span>
            <span>CLIENT NOTES</span>
          </div>
          <div className="quote-content">
            <div className="quote-mark">“</div>
            <blockquote>{testimonials[testimonial].quote}</blockquote>
            <div className="quote-author">
              <div>
                <strong>{testimonials[testimonial].name}</strong>
                <span>{testimonials[testimonial].role}</span>
              </div>
              <div className="quote-controls">
                <button
                  onClick={() => setTestimonial((testimonial + 2) % 3)}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft />
                </button>
                <span>
                  0{testimonial + 1} <i>/ 03</i>
                </span>
                <button
                  onClick={() => setTestimonial((testimonial + 1) % 3)}
                  aria-label="Next testimonial"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="faq section-pad" id="faq">
          <div className="section-kicker reveal">
            <span>06 / GOOD TO KNOW</span>
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <div className="faq-layout">
            <div className="reveal">
              <h2>
                Clear answers.
                <br />
                <em>Better starts.</em>
              </h2>
              <p>
                Have another question? Tell us about your project and our team
                can help you understand the next step.
              </p>
              <a className="text-link" href="#contact">
                Ask us directly <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="faq-list reveal">
              {[
                {
                  q: "What types of projects do you take on?",
                  a: "We work across residential, commercial and infrastructure projects. The right scope depends on the site, brief and delivery requirements.",
                },
                {
                  q: "Can you help from the design stage?",
                  a: "Yes. Design and engineering support can be part of the process, helping align the brief, technical requirements and construction plan.",
                },
                {
                  q: "How do you manage project timelines and budgets?",
                  a: "We establish a clear scope and milestones at the planning stage, then communicate progress and any changes as the work moves forward.",
                },
              ].map((item, i) => (
                <div className="faq-item" key={item.q}>
                  <button
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    {openFaq === i ? <Minus /> : <Plus />}
                  </button>
                  {openFaq === i && <p>{item.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="contact section-pad" id="contact">
          <div className="section-kicker reveal">
            <span>06 / MAKE SOMETHING MATTER</span>
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <h2>
                Have a site.
                <br />
                Have a <em>vision?</em>
              </h2>
              <p>
                Tell us what you're thinking. We'll bring the right people,
                questions and experience to the table.
              </p>
              <div className="contact-details">
                <span>LET'S TALK</span>
                <a href="mailto:hello@xtraconstruct.example">
                  hello@xtraconstruct.example <ArrowUpRight size={15} />
                </a>
                <a href="tel:+914400000000">
                  +91 44 0000 0000 <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={submit}>
              <div className="form-row">
                <label>
                  Your name
                  <input required placeholder="Name" />
                </label>
                <label>
                  Email address
                  <input required type="email" placeholder="you@company.com" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  I'm interested in
                  <select defaultValue="" required>
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Building & Construction</option>
                    <option>Design & Engineering</option>
                    <option>Project Management</option>
                    <option>Renovation & Maintenance</option>
                  </select>
                </label>
                <label>
                  Approx. budget
                  <select defaultValue="" required>
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option>Under ₹25 lakh</option>
                    <option>₹25 lakh – ₹1 crore</option>
                    <option>₹1 – 5 crore</option>
                    <option>₹5 crore+</option>
                  </select>
                </label>
              </div>
              <label>
                Tell us a little about your project
                <textarea
                  rows="3"
                  placeholder="Location, timeline, what you have in mind..."
                ></textarea>
              </label>
              <button
                className="button button-orange form-submit"
                type="submit"
              >
                {sent ? "Message received" : "Send project enquiry"}{" "}
                <ArrowUpRight size={17} />
              </button>
              {sent && (
                <p className="form-success">
                  Thanks — your enquiry has been recorded in this demo.
                </p>
              )}
              <small className="form-note">
                By submitting, you agree to be contacted about your enquiry.
              </small>
            </form>
          </div>
        </section>
      </main>
      <section className="partners section-pad">
        <div className="section-kicker">
          <span>BUILT ON COLLABORATION</span>
          <span>OUR PARTNER NETWORK</span>
        </div>
        <div className="partner-names">
          <span>STRUCTURA</span>
          <span>FORM / WORKS</span>
          <span>GROUNDLINE</span>
          <span>BUILDWELL</span>
          <span>ARC & CO.</span>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">
              <i />
              <i />
              <i />
            </span>
            <span>
              XTRA<span className="brand-sub">CONSTRUCT</span>
            </span>
          </a>
          <p>
            Thoughtful construction.
            <br />A stronger tomorrow.
          </p>
          <div className="socials">
            <a href="#contact" aria-label="Instagram">
              <Instagram />
            </a>
            <a href="#contact" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href="#contact" aria-label="Facebook">
              <Facebook />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 XTRA CONSTRUCT. ALL RIGHTS RESERVED.</span>
          <span>
            BUILT WITH INTENT <b>✳</b> CHENNAI, INDIA
          </span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
      {cookie && (
        <div className="cookie">
          <span>We use cookies to improve your browsing experience.</span>
          <button
            onClick={() => {
              localStorage.setItem("xb-cookie", "yes");
              setCookie(false);
            }}
          >
            Accept
          </button>
          <button
            className="cookie-x"
            onClick={() => setCookie(false)}
            aria-label="Close cookie notice"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {video && (
        <div className="modal" onClick={() => setVideo(false)}>
          <button className="modal-close" onClick={() => setVideo(false)}>
            <X />
          </button>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-play">
              <Play fill="currentColor" />
            </div>
            <span>OUR APPROACH / XTRA CONSTRUCT</span>
            <h3>
              Build with intention.
              <br />
              <em>Deliver with integrity.</em>
            </h3>
            <p>
              We believe the best projects start with a conversation, grow
              through collaboration and stand the test of time.
            </p>
            <button
              className="button button-orange"
              onClick={() => {
                setVideo(false);
                document
                  .querySelector("#contact")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Let's start a conversation <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
