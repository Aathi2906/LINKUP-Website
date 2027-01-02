import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  BarChart3,
  Check,
  Code2,
  Compass,
  Layers3,
  Megaphone,
  MousePointer2,
  Search,
  Share2,
  Sparkles,
  Workflow,
} from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

const services = [
  {
    number: "01",
    title: "Web development",
    description: "Build responsive, user-friendly websites and e-commerce platforms that strengthen your online presence and support business growth.",
    icon: Code2,
    tags: ["Websites", "Digital products", "E-commerce"],
  },
  {
    number: "02",
    title: "Social media management",
    description: "Build your brand online with social media management, engaging content, platform strategy and consistent audience engagement.",
    icon: Share2,
    tags: ["Strategy", "Content", "Community"],
  },
  {
    number: "03",
    title: "Search engine optimisation",
    description: "Improve your website's Google visibility, organic traffic and search rankings with effective SEO strategies.",
    icon: Search,
    tags: ["Technical SEO", "On-page", "Content"],
  },
  {
    number: "04",
    title: "Digital marketing",
    description: "Reach the right audience through digital marketing strategies, online advertising, campaign management and performance tracking.",
    icon: Megaphone,
    tags: ["Campaigns", "Paid media", "Analytics"],
  },
];

const process = [
  { number: "01", title: "Discover", copy: "We start with your context: the people you serve, the friction you see and the ambition behind the work.", icon: Compass },
  { number: "02", title: "Define", copy: "We turn the conversation into a focused brief, a shared direction and a practical plan for moving forward.", icon: Layers3 },
  { number: "03", title: "Create", copy: "Design, content and engineering come together in considered iterations, with decisions made in the open.", icon: Sparkles },
  { number: "04", title: "Deliver", copy: "We refine, launch and hand over with the details documented and the next steps clear.", icon: Workflow },
];

const concepts = [
  { id: "A", title: "Service-led commerce", category: "WEB EXPERIENCE", copy: "A demonstration concept exploring a clearer path from product discovery to purchase.", shape: "concept-shop" },
  { id: "B", title: "A social identity system", category: "SOCIAL PRESENCE", copy: "A demonstration concept for a recognisable, flexible voice across social touchpoints.", shape: "concept-social" },
  { id: "C", title: "Local discovery, made simple", category: "SEARCH & CONTENT", copy: "A demonstration concept showing how useful content can make a service easier to find.", shape: "concept-search" },
];

const faqs = [
  { q: "What kind of businesses do you work with?", a: "We work with teams that want to make their digital presence clearer, more useful and easier to grow. The right fit starts with understanding your audience, your goals and the kind of support you need." },
  { q: "Can I work with LINKUP on one service only?", a: "Yes. You can engage us for a focused web, social media, SEO or digital marketing project. If a connected approach would help, we can discuss that as part of the discovery conversation." },
  { q: "How do projects usually begin?", a: "Start with the project enquiry on this page. Share the essentials, and we can use that context to have a more useful first conversation about scope, timing and next steps." },
  { q: "How do you handle budgets and timelines?", a: "We discuss budget and timing early, then shape a scope around the priorities. Any estimate or delivery plan is confirmed together before work begins." },
  { q: "Do you provide ongoing support after launch?", a: "Ongoing support can be discussed based on what the project needs. We make the handover clear and outline any continuing work before agreeing to it." },
  const faqs = [
  { q: "What digital marketing services does LINKUP offer?", a: "LINKUP offers web development, SEO services, social media management and digital marketing solutions to help businesses improve their online presence and reach their target audience." },
];

function SectionHeading({ eyebrow, title, text, tone = "dark" }: { eyebrow: string; title: React.ReactNode; text?: string; tone?: "dark" | "light" }) {
  return (
    <div className={`section-heading ${tone}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow"><i />INDEPENDENT DIGITAL PARTNER</span>
            <h1> SEO, Web Development & Digital Marketing for Growing Businesses/><span>connection</span><br />count.</h1>
            <p className="hero-tagline">Connect people. Connect services. Connect businesses.</p>
            <p className="about-body">
            LINKUP Digital Solutions helps businesses grow online through SEO services, web development, social media management and digital marketing. We help brands improve their online visibility, connect with customers and build a stronger digital presence.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">Start a conversation <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#services">Explore what we do <ArrowDown size={15} /></a>
            </div>
          </Reveal>
          <div className="hero-note"><span className="note-line" />GOOD WORK STARTS WITH A GOOD CONNECTION</div>
        </div>
        <HeroVisual />
        <div className="hero-bottomline"><span>LINKUP DIGITAL SOLUTIONS</span><span>DESIGNING WHAT&apos;S NEXT <ArrowDown size={13} /></span></div>
        <div className="hero-grid-mark" aria-hidden="true"><span /><span /><span /><span /></div>
      </section>

      <section className="intro-band" aria-label="Our approach">
        <div className="section-wrap intro-inner">
          <div className="intro-label"><Asterisk size={20} />A MORE CONNECTED APPROACH</div>
          <p>Digital should feel like one conversation.<br /><span>Not a collection of disconnected pieces.</span></p>
          <a className="round-arrow" href="#about" aria-label="Read about LINKUP"><ArrowDown size={18} /></a>
        </div>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <Reveal className="about-aside">
          <div className="about-graphic" aria-hidden="true">
            <div className="graphic-ring ring-one" /><div className="graphic-ring ring-two" /><div className="graphic-ring ring-three" />
            <span className="graphic-dot dot-one" /><span className="graphic-dot dot-two" /><span className="graphic-dot dot-three" />
            <div className="graphic-core">LDS</div>
            <div className="graphic-tag tag-one">PEOPLE</div><div className="graphic-tag tag-two">POSSIBILITY</div><div className="graphic-tag tag-three">PROGRESS</div>
          </div>
          <span className="about-caption">A shared direction changes everything.</span>
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <SectionHeading eyebrow="ABOUT LINKUP" title={<>Clarity in the work.<br /><em>Connection in every detail.</em></>} />
          <p className="about-body">LINKUP Digital Solutions is a digital partner for businesses ready to make their next move. We look at the whole experience — what people need, where they meet your brand and how each interaction can work better.</p>
          <p className="about-body muted">Then we bring the right mix of web development, social media, search and marketing into one thoughtful direction. Practical, personal and made around your business.</p>
          <div className="about-signature"><span className="signature-mark">LDS</span><span>Connect people. Connect services. Connect businesses.</span></div>
        </Reveal>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-wrap">
          <Reveal><SectionHeading eyebrow="WHAT WE DO" title={<>Four ways to<br /><em>move forward.</em></>} text="The right digital work is never one-size-fits-all. Start with what matters most, and build from there." /></Reveal>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={index * 0.07} className="service-card-wrap">
                  <article className="service-card">
                    <div className="service-card-top"><span className="service-number">{service.number} / 04</span><span className="service-icon"><Icon size={20} strokeWidth={1.6} /></span></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <a className="card-arrow" href="#contact" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={17} /></a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="portfolio section-wrap section-pad" id="portfolio">
        <Reveal><div className="portfolio-heading"><SectionHeading eyebrow="SELECTED DIRECTIONS" title={<>Good ideas deserve<br /><em>good execution.</em></>} text="A few demonstration concepts showing how we think about connected digital experiences." /><span className="demo-note"><span className="demo-dot" />DEMONSTRATION WORK<br />NO CLIENT RESULTS IMPLIED</span></div></Reveal>
        <div className="concept-grid">
          {concepts.map((concept, index) => (
            <Reveal key={concept.id} delay={index * 0.07}>
              <article className="concept-card">
                <div className={`concept-art ${concept.shape}`} aria-hidden="true">
                  <span className="concept-sun" />
                  {concept.id === "A" && <><div className="shop-window"><div className="shop-bar"><span>FORM / OBJECT</span><span>INDEX&nbsp;&nbsp; BAG (0)</span></div><div className="shop-layout"><div className="shop-copy"><small>OBJECTS FOR DAILY LIVING</small><b>Made to<br />stay with you.</b><span>Explore the collection ↗</span></div><div className="shop-product"><div className="product-shape" /><span>FORM / 01</span></div></div></div><span className="art-stamp">A—01</span></>}
                  {concept.id === "B" && <><div className="social-card social-one"><span>GOOD THINGS<br />TAKE SHAPE.</span><i /></div><div className="social-card social-two"><span>MAKE ROOM<br />FOR IDEAS</span><b>↗</b></div><div className="social-ring" /><span className="art-stamp">B—02</span></>}
                  {concept.id === "C" && <><div className="search-sheet"><div className="search-brand">FIELDNOTE <span>DISCOVER</span></div><div className="search-title">Find your<br /><em>next place.</em></div><div className="search-input"><Search size={13} /> Search a service or place <ArrowUpRight size={13} /></div><div className="search-chips"><span>Design</span><span>Care</span><span>Local</span></div></div><span className="art-stamp">C—03</span></>}
                </div>
                <div className="concept-meta"><div><span className="eyebrow">{concept.category}</span><h3>{concept.title}</h3><p>{concept.copy}</p></div><span className="concept-index">{concept.id}</span></div>
                <div className="demo-label"><span />DEMONSTRATION PROJECT</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-wrap">
          <Reveal><div className="process-heading"><SectionHeading eyebrow="OUR PROCESS" title={<>Thoughtful from<br /><em>first hello to handover.</em></>} text="A clear, collaborative path keeps the work grounded and the decisions moving." /><div className="process-aside"><BarChart3 size={18} /><span>OPEN COMMUNICATION<br />AT EVERY STEP</span></div></div></Reveal>
          <div className="process-list">
            {process.map((step, index) => {
              const Icon = step.icon;
              return <Reveal key={step.number} delay={index * 0.06}>
                <article className="process-row"><span className="process-number">{step.number}</span><span className="process-icon"><Icon size={20} strokeWidth={1.6} /></span><h3>{step.title}</h3><p>{step.copy}</p><Check size={16} className="process-check" /></article>
              </Reveal>;
            })}
          </div>
        </div>
      </section>

      <section className="principles section-wrap">
        <div className="principles-inner"><div className="principle-label"><MousePointer2 size={17} />THE LINKUP POINT OF VIEW</div><p>Make it useful.<br /><span>Make it human.<br />Make it <em>connect.</em></span></p><a href="#contact" className="button button-outline">Bring us a challenge <ArrowUpRight size={16} /></a><span className="principle-orbit orbit-a" /><span className="principle-orbit orbit-b" /><span className="principle-orbit orbit-c" /></div>
      </section>

      <section className="faq section-wrap section-pad" id="faq">
        <Reveal><div className="faq-layout"><div><SectionHeading eyebrow="GOOD TO KNOW" title={<>A few things<br /><em>you might ask.</em></>} text="Still wondering if we’re the right fit? Let’s make the first conversation simple." /><a className="text-link faq-contact" href="#contact">Ask us directly <ArrowUpRight size={15} /></a></div><div className="faq-list">{faqs.map((item, index) => <details className="faq-item" key={item.q} open={index === 0}><summary><span className="faq-count">0{index + 1}</span><span>{item.q}</span><span className="faq-plus" aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div></div></Reveal>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-wrap">
          <Reveal><div className="contact-heading"><SectionHeading eyebrow="GET IN TOUCH" tone="light" title={<>The next good<br /><em>connection starts here.</em></>} text="Give us a little context. We’ll take it from there." /><div className="contact-direct"><span className="direct-orbit"><ArrowUpRight size={24} /></span><span>HAVE A QUESTION<br />BEFORE YOU START?</span><a href="#contact-form">Tell us about it <ArrowRight size={15} /></a></div></div></Reveal>
          <div className="contact-layout" id="contact-form"><Reveal><EnquiryForm /></Reveal><Reveal delay={0.12} className="contact-side"><div className="contact-side-top"><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h3>Every project starts with a conversation.</h3><p>No lengthy brief needed. Just tell us what you&apos;re thinking and what a better outcome might look like.</p></div><div className="contact-note"><span className="note-index">01</span><p>We&apos;ll review your enquiry and come back with a clear next step.</p></div><div className="contact-note"><span className="note-index">02</span><p>If it&apos;s a fit, we&apos;ll set up a focused discovery conversation.</p></div><div className="contact-stamp">LDS<span> / ESTABLISH<br />A CONNECTION</span></div></Reveal></div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <div className="footer-top"><a className="footer-mark" href="#home" aria-label="LINKUP Digital Solutions, back to top">LDS</a><p>Connect people.<br />Connect services.<br />Connect businesses.</p><a className="footer-up" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} LINKUP Digital Solutions</span><span>Thoughtfully connected, by design.</span><a href="#contact">Start a conversation <ArrowUpRight size={14} /></a></div>
      </footer>
      </main>
    </>
  );
}
