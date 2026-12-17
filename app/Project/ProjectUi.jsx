"use client";
import data from "../component/data.json";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

function ProjectUi() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <motion.header
          initial="hidden"
          animate="visible"
          variants={item}
className="mx-auto mb-14 flex max-w-2xl flex-col items-center text-center md:mb-20"        >
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Websites I&apos;ve built
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">
            Real projects, built from design to deployment. Need a website made
            for your business? Let&apos;s build yours.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start a project
          </a>
        </motion.header>

        <motion.ul
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {data.map((project) => (
            <motion.li
              key={project.name}
              variants={item}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-white transition-colors duration-300 hover:border-slate-600 focus-within:border-slate-500"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  fill
                  sizes="(min-width: 1024px) 284px, (min-width: 640px) 30vw, 70vw"
                  className="object-cover transition duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <h2 className="text-lg font-medium capitalize">
                  {project.name}
                </h2>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} (opens in a new tab)`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-slate-950 transition hover:text-black after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                  >
                    Visit site
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    >
                      <path d="M6 14 14 6M7 6h7v7" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </main>
  );
}

export default ProjectUi;