 import Image from "next/image";
import styles from "./page.module.css";
 import SectionInViewMotion from "./components/SectionInViewMotion";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const heroHighlights = [
  {
    label: "AI Automation",
    href: "#services",
    className: "heroBadgeAutomation",
  },
  {
    label: "AI Software",
    href: "#work",
    className: "heroBadgeSoftware",
  },
  {
    label: "AI Video",
    href: "#work",
    className: "heroBadgeVideo",
  },
];

const capabilities = [
  {
    number: "01",
    title: "AI Automation",
    description:
      "Connect tools and move repetitive work through dependable, human-friendly workflows.",
  },
  {
    number: "02",
    title: "AI Software Development",
    description:
      "Build useful software that brings AI into a clear product experience.",
  },
  {
    number: "03",
    title: "AI Video Production",
    description:
      "Create product-focused AI video concepts and content for launches and advertising.",
  },
];

const services = [
  {
    number: "01",
    title: "AI Automation & Workflow Integration",
    summary:
      "I connect the tools a business already uses and add AI where it can make a workflow more useful.",
    problem:
      "Manual handoffs, repeated data entry, and leads or requests that are easy to miss.",
    deliverables:
      "Workflow mapping, automation setup, API or webhook connections, and a clear handover.",
  },
  {
    number: "02",
    title: "AI-Powered Software Development",
    summary:
      "I build web software around a real use case, with AI features shaped to fit the product.",
    problem:
      "An idea that needs a working interface, connected services, or an AI-assisted user flow.",
    deliverables:
      "A responsive application, service integrations, and maintainable project code.",
  },
  {
    number: "03",
    title: "AI Video Production & Advertising",
    summary:
      "I develop AI-assisted product video concepts and creative for social content and advertising.",
    problem:
      "A product that needs visual content to explain what it is and help it stand out.",
    deliverables:
      "Creative direction, AI-generated video assets, and edited product-focused content.",
  },
  {
    number: "04",
    title: "AI Integration & Custom Solutions",
    summary:
      "I fit AI services and integrations around the way a team needs its software to work.",
    problem:
      "Disconnected systems or a specific business task that off-the-shelf tools do not cover.",
    deliverables:
      "An integration plan, API or webhook implementation, and a tested custom solution.",
  },
];

const process = [
  {
    title: "Discover",
    description: "Understand the goal, people involved, and current friction.",
  },
  {
    title: "Map",
    description: "Agree on the flow, scope, integrations, and what success looks like.",
  },
  {
    title: "Build",
    description: "Create the workflow, software, or video in clear, reviewable steps.",
  },
  {
    title: "Test",
    description: "Check the important paths and refine the details together.",
  },
  {
    title: "Hand over",
    description: "Share the finished work and explain how to use or maintain it.",
  },
];

const projects = [
  {
    number: "01",
    title: "AI Lead Qualification & Automation System",
    category: "AI automation",
    origin: "Personal project",
    image: "/autom.jpg",
    imageAlt:
      "Automation workflow connecting Telegram, Google Sheets, Gmail, HTTP, and JSON steps.",
    summary:
      "A personal workflow concept for receiving Telegram enquiries, routing information, and keeping follow-up steps connected.",
    caseStudy:
      "The workflow brings lead information into one path, applies routing, and connects message, email, and spreadsheet actions. The emphasis is on making each handoff visible and easier to manage.",
    technologies: [
      "Make.com",
      "Telegram",
      "Google Sheets",
      "Gmail",
      "HTTP & JSON",
    ],
    links: [],
  },
  {
    number: "02",
    title: "Brandify: AI-Powered Content Creation SaaS",
    category: "AI software",
    origin: "Personal project",
    image: "/bra.jpg",
    imageAlt:
      "Brandify landing page showing an AI-assisted content idea interface.",
    summary:
      "A content creation product concept designed to help creators move from a blank page to a starting idea.",
    caseStudy:
      "Brandify frames content generation around a creator's niche and ambitions, then presents ideas in a visual, approachable interface. Explore the live project or its source code.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    links: [
      {
        label: "Live project",
        href: "https://brandify-jade.vercel.app/",
      },
      {
        label: "Source code",
        href: "https://github.com/Darlucian/Brandify",
      },
    ],
  },
  {
    number: "03",
    title: "AI Product Advertisements & Launch Videos",
    category: "AI video",
    origin: "Personal project",
    image: "/ava.jpg",
    imageAlt:
      "Skincare product launch concept shown as a grid of product and campaign visuals.",
    summary:
      "A personal AI video showcase exploring product-led creative for a skincare launch concept.",
    caseStudy:
      "The project explores how product imagery, campaign framing, and AI video-generation tools can come together as a launch-ready creative direction. View more on Instagram.",
    technologies: ["Video Generation tools"],
    links: [
      {
        label: "View on Instagram",
        href: "https://www.instagram.com/dar_ling_khan/",
      },
    ],
  },
];

const toolGroups = [
  {
    title: "Daily",
    tools: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Supabase",
      "Make.com",
      "N8N",
      "Claude",
      "HubSpot",
    ],
  },
  {
    title: "Comfortable",
    tools: [
      "GitHub Actions",
      "REST APIs and webhooks",
      "OAuth",
      "Python",
      "Figma",
      "Video Generation tools",
      "SQL",
    ],
  },
  {
    title: "Learning",
    tools: ["Linux", "Docker", "AWS", "Terraform", "Flutter"],
  },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
  headingId,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  headingId?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={headingId}>{title}</h2>
      {intro ? <p className={styles.sectionIntro}>{intro}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.wordmark} href="#home" aria-label="Darlington, home">
            <span className={styles.wordmarkMark} aria-hidden="true">
              D
            </span>
            <span>Darlington</span>
          </a>
          <nav className={styles.navigation} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className={styles.headerContact} href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <SectionInViewMotion />
        <section
          className={styles.hero}
          id="home"
          aria-labelledby="hero-title"
          data-scroll-reveal
        >
          {/* Add your Framer Motion client component for the hero text and image-side buttons here. */}
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.availability}>
                <span aria-hidden="true" />
                Port Harcourt, Nigeria <span className={styles.dot}>·</span> UTC+1
              </p>
              <h1 id="hero-title">
                I build useful
                <br />
                <span>AI-powered</span> things.
              </h1>
              <p className={styles.heroRoles}>
                Full Stack AI Engineer <span> / </span> AI UGC Creator &amp; AI
                Content Engineer
              </p>
              <p className={styles.heroText}>
                I build business automations, API integrations, AI software, and
                AI product videos for startups, agencies, and service businesses.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.buttonPrimary} href="#contact">
                  Get in touch <span aria-hidden="true">↗</span>
                </a>
                <a className={styles.buttonText} href="#work">
                  Explore my work <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className={styles.heroNote}>Thoughtful systems. Clear handovers.</p>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/og-image.png"
                  alt="Portrait of Darlington Iroegbu"
                  width={500}
                  height={500}
                  priority
                  sizes="(max-width: 760px) 72vw, 390px"
                  className={styles.portrait}
                />
              </div>
              {heroHighlights.map((highlight) => (
                <a
                  className={`${styles.heroBadge} ${styles[highlight.className]}`}
                  href={highlight.href}
                  key={highlight.label}
                >
                  <span className={styles.heroBadgeDot} aria-hidden="true" />
                  {highlight.label}
                  <span className={styles.heroBadgeArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
              <div className={styles.visualTag}>
                <span className={styles.tagDot} />
                Build with intention
              </div>
              <div className={styles.heroIndex} aria-hidden="true">
                <span>PH</span>
                <span>UTC+1</span>
              </div>
            </div>
          </div>
          <div className={styles.heroBottom} aria-hidden="true">
            <span>Engineering</span>
            <span className={styles.heroBottomLine} />
            <span>Automation · Software · Video</span>
          </div>
        </section>

        <section
          className={styles.proofStrip}
          aria-label="At a glance"
          data-scroll-reveal
        >
          <div className={styles.proofItem}>
            <span className={styles.proofValue}>Based in</span>
            <span className={styles.proofLabel}>Port Harcourt, Nigeria</span>
          </div>
          <div className={styles.proofItem}>
            <span className={styles.proofValue}>UTC+1</span>
            <span className={styles.proofLabel}>West Africa Time</span>
          </div>
          <div className={styles.proofItem}>
            <span className={styles.proofValue}>Full Stack AI Engineer</span>
            <span className={styles.proofLabel}>AI UGC Creator &amp; AI Content Engineer</span>
          </div>
        </section>

        <section
          className={styles.capabilities}
          aria-labelledby="capabilities-title"
          data-scroll-reveal
        >
          <div className={styles.capabilitiesIntro}>
            <p className={styles.eyebrow}>What I bring together</p>
            <h2 id="capabilities-title">
              Practical systems,
              <br />
              <span>made for people.</span>
            </h2>
          </div>
          <div className={styles.capabilityList}>
            {capabilities.map((capability) => (
              <article className={styles.capability} key={capability.number}>
                <span className={styles.cardNumber}>{capability.number}</span>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </div>
                <span className={styles.capabilityArrow} aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.servicesSection}
          id="services"
          data-scroll-reveal
        >
          <div className={styles.sectionContainer}>
            <SectionHeading
              eyebrow="Ways I can help"
              title="Services built around the problem."
              intro="From a single connection to a complete product, we can start with the part that matters most."
            />
            <div className={styles.serviceList}>
              {services.map((service) => (
                <article className={styles.service} key={service.number}>
                  <span className={styles.serviceNumber}>{service.number}</span>
                  <div className={styles.serviceMain}>
                    <h3>{service.title}</h3>
                    <p className={styles.serviceSummary}>{service.summary}</p>
                    <div className={styles.serviceDetails}>
                      <div>
                        <h4>Problem I help solve</h4>
                        <p>{service.problem}</p>
                      </div>
                      <div>
                        <h4>What we can deliver</h4>
                        <p>{service.deliverables}</p>
                      </div>
                    </div>
                  </div>
                  <a
                    className={styles.serviceLink}
                    href={`mailto:iroegbudarlington0@gmail.com?subject=${encodeURIComponent(`Enquiry: ${service.title}`)}`}
                    aria-label={`Enquire about ${service.title}`}
                  >
                    <span>Enquire</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={styles.processSection}
          aria-labelledby="process-title"
          data-scroll-reveal
        >
          <div className={styles.sectionContainer}>
            <SectionHeading
              eyebrow="A clear path from idea to handover"
              title="My process"
              intro="A collaborative, practical approach with room to check direction as we go."
              headingId="process-title"
            />
            <ol className={styles.processList}>
              {process.map((step, index) => (
                <li className={styles.processStep} key={step.title}>
                  <span className={styles.processNumber}>
                    0{index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.workSection} id="work" data-scroll-reveal>
          <div className={styles.sectionContainer}>
            <SectionHeading
              eyebrow="Selected work"
              title="Ideas made tangible."
              intro="Personal projects exploring automation, AI software, and product-led creative."
            />
            <div className={styles.projectList}>
              {projects.map((project) => (
                <article className={styles.project} key={project.number}>
                  <div
                    className={
                      project.number === "03"
                        ? `${styles.projectImageWrap} ${styles.projectImagePortrait}`
                        : styles.projectImageWrap
                    }
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 760px) 100vw, 50vw"
                      className={styles.projectImage}
                    />
                    <span className={styles.projectImageNumber}>
                      PROJECT {project.number}
                    </span>
                  </div>
                  <div className={styles.projectContent}>
                    <div className={styles.projectMeta}>
                      <span>{project.category}</span>
                      <span>{project.origin}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className={styles.projectSummary}>{project.summary}</p>
                    <div className={styles.caseStudy}>
                      <h4>Case study</h4>
                      <p>{project.caseStudy}</p>
                    </div>
                    <div className={styles.projectTech}>
                      <h4>Technologies</h4>
                      <ul aria-label={`${project.title} technologies`}>
                        {project.technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                    {project.links.length > 0 ? (
                      <div className={styles.projectLinks}>
                        {project.links.map((link) => (
                          <a
                            href={link.href}
                            key={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.aboutSection} id="about" data-scroll-reveal>
          <div className={styles.sectionContainer}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutIntro}>
                <SectionHeading
                  eyebrow="A little about me"
                  title="Engineering meets creative thinking."
                />
                <p>
                  I&apos;m Darlington, a Full Stack AI Engineer and AI UGC
                  Creator &amp; AI Content Engineer based in Port Harcourt,
                  Nigeria. My work brings together business automation, API
                  integrations, AI-powered software, and product video.
                </p>
                <p>
                  I aim to understand the real task first, make the solution
                  clear, and hand over work people can confidently use.
                </p>
                <a className={styles.inlineLink} href="#contact">
                  More about working together <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className={styles.tools}>
                <p className={styles.eyebrow}>Tools &amp; technologies</p>
                {toolGroups.map((group) => (
                  <div className={styles.toolGroup} key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contactSection} id="contact" data-scroll-reveal>
          <div className={styles.contactDecor} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.contactInner}>
            <p className={styles.eyebrow}>Have a project in mind?</p>
            <h2>
              Let&apos;s make
              <br />
              <span>something useful.</span>
            </h2>
            <p className={styles.contactIntro}>
              Tell me what you&apos;re working on and where you need a hand.
            </p>
            <a
              className={styles.contactEmail}
              href="mailto:iroegbudarlington0@gmail.com"
            >
              iroegbudarlington0@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <div className={styles.contactLinks}>
              <a
                href="http://www.linkedin.com/in/darlington-iroegbu-87b836293/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/Darlucian"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.instagram.com/dar_ling_khan/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://calendly.com/iroegbudarlington/30min"
                target="_blank"
                rel="noreferrer"
              >
                Book a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <a className={styles.footerName} href="#home">
            Darlington Iroegbu <span aria-hidden="true">↑</span>
          </a>
          <p>© Darlington Iroegbu. All content and work shown here are my own.</p>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
