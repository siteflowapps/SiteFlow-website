"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Check,
  ChevronRight,
  CircleDot,
  FileSignature,
  LineChart,
  Mail,
  Network,
  Plus,
  Rocket,
  Sparkles,
  Workflow,
} from "lucide-react";

const products = [
  {
    name: "Atlas",
    eyebrow: "Marketing intelligence platform",
    description: "Understand spending. Measure impact. Optimize growth.",
    url: "atlas.siteflow.tech",
    icon: LineChart,
    tint: "from-coral/18 to-orangeSoft/20",
  },
  {
    name: "CDO",
    eyebrow: "Customer growth and operations platform",
    description: "Centralized operational visibility for growing organizations.",
    url: "cdo.siteflow.tech",
    icon: BarChart3,
    tint: "from-violetModern/16 to-coral/12",
  },
  {
    name: "Ops",
    eyebrow: "Operations management system",
    description: "Streamline workflows, execution and monitoring.",
    url: "ops.siteflow.tech",
    icon: Workflow,
    tint: "from-orangeSoft/22 to-coral/14",
  },
  {
    name: "Signature",
    eyebrow: "Digital approval and signing platform",
    description: "Secure approvals, signatures and document flows.",
    url: "signature.siteflow.tech",
    icon: FileSignature,
    tint: "from-violetModern/14 to-orangeSoft/18",
  },
  {
    name: "Future Products",
    eyebrow: "Coming soon",
    description: "More focused products are currently in development.",
    url: "siteflow.tech/products",
    icon: Plus,
    tint: "from-coral/12 to-violetModern/14",
  },
];

const pillars = [
  {
    title: "Focused",
    description: "Each product solves one problem exceptionally well.",
    icon: CircleDot,
  },
  {
    title: "Connected",
    description: "Products work independently but integrate naturally.",
    icon: Network,
  },
  {
    title: "Scalable",
    description: "Built to grow with teams from startup to enterprise.",
    icon: Rocket,
  },
];

const roadmap = [
  { name: "Ops", status: "live" },
  { name: "Atlas", status: "live" },
  { name: "CDO", status: "live" },
  { name: "Signature", status: "next" },
  { name: "Future Products", status: "future" },
];

const ecosystemNodes = ["Atlas", "Ops", "Signature", "CDO", "Future Products"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <ProductEcosystem />
      <WhySiteflow />
      <Architecture />
      <LongTermVision />
      <Roadmap />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/72 px-4 py-3 shadow-[0_14px_42px_rgba(17,24,39,0.08)] backdrop-blur-xl sm:px-5"
      >
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
          <span className="grid size-9 place-items-center rounded-full animated-gradient text-white shadow-glow">
            <Blocks aria-hidden="true" size={18} />
          </span>
          <span>Siteflow</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          <a className="transition hover:text-ink" href="#products">
            Products
          </a>
          <a className="transition hover:text-ink" href="#architecture">
            Ecosystem
          </a>
          <a className="transition hover:text-ink" href="#vision">
            Vision
          </a>
          <a className="transition hover:text-ink" href="#roadmap">
            Roadmap
          </a>
        </div>
        <a
          href="mailto:hello@siteflow.tech"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
        >
          Contact
          <Mail aria-hidden="true" size={15} />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative px-4 pb-20 pt-32 sm:px-6 sm:pb-24 lg:pt-40">
      <div className="absolute left-1/2 top-20 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,87,0.18),transparent_68%)] blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }} className="text-center lg:text-left">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm font-semibold text-ink shadow-sm backdrop-blur lg:mx-0">
            <Sparkles aria-hidden="true" size={16} className="text-coral" />
            Building software that removes operational complexity.
          </div>
          <h1 className="max-w-5xl text-balance text-5xl font-semibold leading-[1.02] tracking-normal text-ink sm:text-6xl lg:text-7xl">
            Building products that simplify how modern businesses operate.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted sm:text-xl lg:mx-0">
            Siteflow is the home for a growing ecosystem of software products focused on operations,
            workflows, analytics, automation, and business growth.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full animated-gradient px-6 py-3.5 text-base font-semibold text-white shadow-glow transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
            >
              Explore Products
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a
              href="mailto:hello@siteflow.tech"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-6 py-3.5 text-base font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-coral/30 focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
            >
              Contact Us
              <ChevronRight aria-hidden="true" size={18} />
            </a>
          </div>
        </motion.div>
        <EcosystemOrbital />
      </div>
    </section>
  );
}

function EcosystemOrbital() {
  const nodePositions = [
    "left-[4%] top-[22%]",
    "right-[2%] top-[24%]",
    "right-[7%] bottom-[20%]",
    "left-[13%] bottom-[14%]",
    "left-1/2 top-[3%] -translate-x-1/2",
  ];

  return (
    <motion.div
      aria-label="Siteflow ecosystem visualization"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
    >
      <div className="absolute inset-6 rounded-full border border-dashed border-coral/24" />
      <div className="absolute inset-20 rounded-full border border-dashed border-violetModern/22" />
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass-panel flex size-36 flex-col items-center justify-center rounded-[2rem] text-center sm:size-40"
        >
          <span className="grid size-11 place-items-center rounded-2xl animated-gradient text-white shadow-glow">
            <Blocks aria-hidden="true" size={21} />
          </span>
          <span className="mt-3 text-xl font-semibold tracking-normal">Siteflow</span>
          <span className="mt-1 text-xs font-medium text-muted">Product ecosystem</span>
        </motion.div>
      </div>
      {ecosystemNodes.map((node, index) => {
        return (
          <div key={node} className={`absolute ${nodePositions[index]}`}>
            <motion.div
              animate={{ y: [0, index % 2 ? 9 : -9, 0] }}
              transition={{ duration: 4.8 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel min-w-32 rounded-2xl px-4 py-3 text-center"
            >
              <span className="text-sm font-semibold text-ink">{node}</span>
            </motion.div>
          </div>
        );
      })}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 520 520" fill="none" aria-hidden="true">
        {[
          "M260 260 C170 210 120 160 85 130",
          "M260 260 C350 210 415 170 455 145",
          "M260 260 C345 310 405 365 440 420",
          "M260 260 C190 335 145 395 110 440",
          "M260 260 C260 185 260 105 260 45",
        ].map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.58 }}
            transition={{ duration: 1.4, delay: 0.4 }}
          />
        ))}
        <defs>
          <linearGradient id="lineGradient" x1="92" y1="90" x2="440" y2="430">
            <stop stopColor="#FF6B57" />
            <stop offset="0.52" stopColor="#FFB86C" />
            <stop offset="1" stopColor="#7C5CFC" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function ProductEcosystem() {
  return (
    <section id="products" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          kicker="Product ecosystem"
          title="Products in the Siteflow ecosystem"
          copy="Instead of creating one large platform, Siteflow develops specialized products that solve specific business problems exceptionally well."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.a
                key={product.name}
                href={`https://${product.url}`}
                target="_blank"
                rel="noreferrer"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group rounded-[1.75rem] border border-ink/7 bg-white p-6 shadow-[0_18px_58px_rgba(17,24,39,0.07)] transition focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
              >
                <div className={`mb-8 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${product.tint}`}>
                  <Icon aria-hidden="true" size={25} className="text-ink" />
                </div>
                <p className="text-sm font-semibold text-coral">{product.eyebrow}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-normal text-ink">{product.name}</h3>
                <p className="mt-4 min-h-16 text-pretty text-base leading-7 text-muted">{product.description}</p>
                <div className="mt-8 flex items-center justify-between border-t border-ink/7 pt-5">
                  <span className="text-sm font-medium text-muted">{product.url}</span>
                  <span className="grid size-9 place-items-center rounded-full bg-parchment text-ink transition group-hover:bg-ink group-hover:text-white">
                    <ArrowRight aria-hidden="true" size={17} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhySiteflow() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          kicker="Philosophy"
          title="Why Siteflow exists"
          copy="A collection of focused products designed to simplify operations, workflows, collaboration, analytics, and business execution."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="glass-panel rounded-[1.75rem] p-7"
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-white text-coral shadow-sm">
                  <Icon aria-hidden="true" size={22} />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-normal">{pillar.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          kicker="Ecosystem architecture"
          title="One parent brand. Many focused products."
          copy="Siteflow is the studio layer behind each product: shared thinking, durable systems, and a product portfolio that can expand over time."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-90px" }}
          variants={fadeUp}
          transition={{ duration: 0.65 }}
          className="mt-12 rounded-[2rem] border border-white/80 bg-white/70 p-5 shadow-premium backdrop-blur-xl sm:p-8"
        >
          <div className="relative mx-auto flex max-w-5xl flex-col items-center py-8">
            <motion.div whileHover={{ scale: 1.03 }} className="animated-gradient rounded-[1.5rem] p-[1px] shadow-glow">
              <div className="rounded-[1.45rem] bg-white px-8 py-5 text-center">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">Parent brand</div>
                <div className="mt-1 text-3xl font-semibold tracking-normal text-ink">Siteflow</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: 72 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-px bg-gradient-to-b from-coral via-orangeSoft to-violetModern"
            />
            <div className="rounded-2xl border border-ink/7 bg-parchment px-6 py-3 text-sm font-semibold text-ink shadow-sm">
              Platform thinking
            </div>
            <div className="mt-8 grid w-full gap-4 md:grid-cols-4">
              {products.slice(0, 4).map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-ink/7 bg-white p-5 text-center shadow-sm"
                >
                  <div className="text-lg font-semibold">{product.name}</div>
                  <div className="mt-2 text-sm leading-6 text-muted">{product.eyebrow}</div>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-5 rounded-2xl border border-dashed border-violetModern/35 bg-white/70 px-6 py-4 text-center text-sm font-semibold text-muted"
            >
              Future Products
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LongTermVision() {
  const visionPrinciples = [
    { title: "Practical", description: "Real problems, not trends" },
    { title: "Durable", description: "Built to last and grow" },
    { title: "Focused", description: "Depth over breadth" },
  ];

  return (
    <section id="vision" className="px-4 py-20 sm:px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.65 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#0E1628] px-6 py-16 text-center text-white shadow-[0_32px_90px_rgba(17,24,39,0.18)] sm:rounded-[2.5rem] sm:px-10 sm:py-20 lg:px-24"
      >
        <div className="absolute left-[-9rem] top-[-10rem] h-[24rem] w-[24rem] rounded-full bg-coral/22 blur-[120px]" />
        <div className="absolute bottom-[-9rem] right-[-7rem] h-[26rem] w-[26rem] rounded-full bg-violetModern/38 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.055),transparent_34%)]" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-orangeSoft sm:text-sm">
            Building for the long term
          </p>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
            We build software with{" "}
            <span className="bg-gradient-to-r from-coral via-orangeSoft to-violetModern bg-clip-text text-transparent">
              staying power.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-pretty text-base leading-8 text-white/68 sm:text-lg">
            Siteflow is focused on creating practical software that helps organizations operate more efficiently.
            Rather than chasing trends, we invest in products that solve real operational challenges and deliver
            long-term value.
          </p>
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
            {visionPrinciples.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/12 bg-white/[0.045] p-5 backdrop-blur transition"
              >
                <h3 className="text-base font-semibold text-white">{principle.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/58">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          kicker="Product roadmap"
          title="A growing portfolio of focused software."
          copy="Current products establish the foundation. New products will extend the ecosystem as teams need sharper tools for modern operations."
        />
        <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-premium backdrop-blur sm:p-8">
          <div className="grid gap-4 md:grid-cols-5">
            {roadmap.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative rounded-2xl border border-ink/7 bg-white p-5"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span
                    className={`grid size-9 place-items-center rounded-full ${
                      item.status === "live" ? "bg-ink text-white" : item.status === "next" ? "bg-coral text-white" : "bg-parchment text-muted"
                    }`}
                  >
                    {item.status === "live" ? <Check aria-hidden="true" size={17} /> : <ArrowRight aria-hidden="true" size={17} />}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {item.status === "live" ? "Live" : item.status === "next" ? "Next" : "Future"}
                  </span>
                </div>
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-parchment">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.status === "future" ? "36%" : item.status === "next" ? "68%" : "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.25 + index * 0.1 }}
                    className="h-full rounded-full animated-gradient"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">{kicker}</p>
      <h2 className="mt-4 text-balance text-4xl font-semibold tracking-normal text-ink sm:text-5xl">{title}</h2>
      <p className="mt-5 text-pretty text-lg leading-8 text-muted">{copy}</p>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-8 pt-16 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink p-8 text-white sm:p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-2 text-xl font-semibold">
              <span className="grid size-9 place-items-center rounded-full animated-gradient">
                <Blocks aria-hidden="true" size={18} />
              </span>
              Siteflow
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">Building software that simplifies operations.</p>
          </div>
          <FooterColumn title="Products" links={["Atlas", "CDO", "Ops", "Signature"]} />
          <FooterColumn title="Company" links={["About", "Contact", "Careers"]} />
          <FooterColumn title="Socials" links={["LinkedIn", "X", "GitHub"]} />
        </div>
        <div className="mt-10 border-t border-white/12 pt-6 text-sm text-white/56">© 2026 Siteflow</div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-white/62">
        {links.map((link) => (
          <li key={link}>
            <a className="transition hover:text-white" href={link === "Contact" ? "mailto:hello@siteflow.tech" : "#top"}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
