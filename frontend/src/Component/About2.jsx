
import React from "react";
import { motion } from "framer-motion";

export default function About2() {
  const particles = Array.from({ length: 35 });

  const positions = [
    ["5%", "12%"], ["12%", "30%"], ["18%", "75%"],
    ["25%", "18%"], ["30%", "88%"], ["37%", "10%"],
    ["43%", "68%"], ["48%", "25%"], ["55%", "82%"],
    ["62%", "15%"], ["68%", "55%"], ["73%", "88%"],
    ["79%", "22%"], ["85%", "68%"], ["92%", "12%"],
    ["96%", "78%"], ["8%", "55%"], ["15%", "90%"],
    ["22%", "45%"], ["34%", "52%"], ["40%", "92%"],
    ["52%", "48%"], ["58%", "72%"], ["65%", "38%"],
    ["71%", "8%"], ["77%", "48%"], ["83%", "35%"],
    ["90%", "52%"], ["98%", "42%"], ["3%", "82%"],
    ["10%", "68%"], ["28%", "35%"], ["45%", "15%"],
    ["50%", "90%"], ["60%", "30%"],
  ];

  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden bg-[#020617] text-white">

      {/* BACKGROUND GLOW */}
      <div className="absolute -left-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[150px]" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      {/* PARTICLES */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {particles.map((_, index) => (
          <motion.span
            key={index}
            className={`absolute rounded-full ${
              index % 2 === 0 ? "bg-cyan-300" : "bg-blue-400"
            }`}
            style={{
              left: positions[index][0],
              top: positions[index][1],
              width: index % 4 === 0 ? "4px" : "2px",
              height: index % 4 === 0 ? "4px" : "2px",
              boxShadow: "0 0 12px rgba(34,211,238,0.8)",
            }}
            animate={{
              opacity: [0.2, 1, 0.3, 0.8, 0.2],
              scale: [0.8, 1.5, 1, 1.3, 0.8],
            }}
            transition={{
              duration: 3 + (index % 5),
              repeat: Infinity,
              delay: (index % 7) * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:px-12">

        {/* ORIGINAL HEADING - SAME SIZE AND COLORS */}
        <motion.div
          className="mb-12 text-center px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.p
            className="mb-3 text-sm tracking-wide text-cyan-300 sm:text-base md:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            👋 Hey, I Am Sadaqat Aly Founder and Chief Executive :-
          </motion.p>

          <motion.h1
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.25)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Sadaqat Aly | Founder And Chief Executive Of Web Collection Technology
          </motion.h1>
        </motion.div>

        {/* HERO GRID */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">

          {/* FOUNDER IMAGE */}
          <motion.div
            className="relative mx-auto w-full max-w-[340px] md:max-w-none"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-cyan-400/20 via-blue-600/10 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-cyan-300/20 bg-gradient-to-br from-blue-900/40 to-slate-950/80 p-3 shadow-[0_0_60px_rgba(34,211,238,0.12)]">

              <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/60 via-transparent to-cyan-400/10" />

              <img
                src="./aboutsir.png"
                alt="Sadaqat Aly - Founder and Chief Executive"
                className="relative z-10 mx-auto block h-[340px] w-full rounded-[20px] object-cover object-top sm:h-[420px] md:h-[480px] lg:h-[520px]"
              />

              {/* IMAGE NAME CARD */}
              <div className="absolute bottom-3 left-3 right-3 z-20 rounded-2xl border border-white/10 bg-[#020617]/80 p-4 text-center backdrop-blur-xl">
                <p className="text-lg font-bold tracking-wide text-white sm:text-xl">
                  Sadaqat Aly
                </p>
                <p className="mt-1 text-xs tracking-widest text-cyan-300">
                  FOUNDER & CHIEF EXECUTIVE
                </p>
              </div>
            </div>

            {/* DECORATIVE CORNERS */}
            <div className="absolute -left-3 -top-3 h-14 w-14 rounded-tl-2xl border-l-2 border-t-2 border-cyan-400/70" />
            <div className="absolute -bottom-3 -right-3 h-14 w-14 rounded-br-2xl border-b-2 border-r-2 border-blue-400/70" />
          </motion.div>

          {/* FOUNDER INTRODUCTION */}
          <motion.div
            className="flex flex-col items-center text-center md:items-start md:text-left"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <span className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Web Collection Technology
            </span>

            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
              Building a{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-200 bg-clip-text text-transparent">
                Smarter
              </span>{" "}
              Digital Future.
            </h2>

            <div className="my-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600" />

            <p className="text-sm leading-8 text-slate-300 sm:text-base lg:text-lg">
              I grow businesses by finding new opportunities, building strong
              partnerships, and creating smart strategies that drive results.
              My vision is to bring technology, creativity, and innovation
              together to build meaningful digital solutions.
            </p>

            {/* SPECIALIZATION TAGS */}
            <div className="mt-7 flex flex-wrap justify-center gap-2 md:justify-start">
              {["Technology", "Innovation", "GIS", "Digital Solutions"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium text-cyan-200 transition-all duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/10"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="https://x.com/Alycod3r"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
              >
                X Profile ↗
              </a>

              <a
                href="https://www.linkedin.com/in/sadaqat-aly-24aa9918a/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:text-white"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://www.arcgis.com/home/search.html?restrict=false&sortField=relevance&sortOrder=desc&searchTerm=owner%3A%22Alycod3r%22#content"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
              >
                GIS Blogs ↗
              </a>
            </div>

            {/* SIGNATURE */}
            <div className="mt-10 border-l-2 border-cyan-400/60 pl-4 text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Leadership with a vision
              </p>
              <p className="mt-2 text-sm font-medium text-slate-200">
                Connecting Ideas With Technology.
              </p>
            </div>
          </motion.div>
        </div>

        {/* SCROLL INDICATOR - RIGHT SIDE */}
        <motion.div
          className="absolute right-3 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-cyan-400 sm:flex md:right-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div
            className="h-16 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-600 via-cyan-300 to-blue-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            animate={{
              scaleY: [0.8, 1.1, 0.8],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <span className="rotate-180 text-[10px] font-semibold tracking-[0.3em] [writing-mode:vertical-rl]">
            SCROLL
          </span>
        </motion.div>

      </div>
    </section>
  );
}
