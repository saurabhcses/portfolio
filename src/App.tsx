import { useEffect, useState } from 'react';
import { ArrowRight, Code2, Database, Layers, Layout, Mail, Rocket, ShoppingBag } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SERVICES, SKILL_GROUPS } from './data/portfolioData';

const SERVICE_ICONS = [Layers, Database, ShoppingBag, Layout];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode((p) => !p)} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div className="pointer-events-none absolute inset-x-0 -top-36 -z-10 overflow-hidden blur-3xl">
            <div className="mx-auto h-72 w-[40rem] bg-gradient-to-tr from-indigo-500/25 to-cyan-400/25 opacity-60" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Available for Freelance Projects</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
                Full-Stack Developer building{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  fast, scalable web apps.
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                I&apos;m <strong>Saurabh Mishra</strong>, a Full-Stack Web Developer specializing in{' '}
                <strong>React, TypeScript, Node.js, Express, PostgreSQL, and MongoDB</strong>. I help startups and businesses turn ideas into production-ready SaaS dashboards, e-commerce platforms, and high-converting websites.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                >
                  <span>View Live Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Hire Me</span>
                </a>
                <a
                  href="https://github.com/saurabhcses"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Code2 className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800">
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">3+</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Live Production Apps</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">MERN + SQL</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">PostgreSQL &amp; MongoDB</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">24h</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Fast Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-slate-200 py-20 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              Services
            </span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              How I can help your business
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <ProjectsSection />

        {/* Tech Stack */}
        <section id="skills" className="border-t border-slate-200 py-20 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                  Tech Stack
                </span>
                <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                  Tools &amp; Technologies
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Rocket className="h-4 w-4 text-indigo-600" />
                <span>Clean TypeScript &amp; Production Best Practices</span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{group.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
          <span>© {new Date().getFullYear()} Saurabh Mishra. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="https://github.com/saurabhcses" target="_blank" rel="noreferrer" className="hover:text-indigo-600">
              GitHub
            </a>
            <a href="mailto:saurabhmishrs05@gmail.com" className="hover:text-indigo-600">
              saurabhmishrs05@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
