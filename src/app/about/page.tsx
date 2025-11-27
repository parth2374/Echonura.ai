"use client";
import React from "react";
import { motion } from "framer-motion";
import { Github, Mail, MapPin, Layers } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import RevealButton from "~/components/RevealButton";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter()
  const team = [
    { name: "Parth Bansal", role: "Founder & Lead Developer", bio: "Building Echonura: audio model visualizations and research tools.", twitter: "@parthbansal" },
    { name: "Aisha Khan", role: "ML Researcher", bio: "Works on audio representations and model interpretability.", twitter: "@aishak" },
    { name: "Ravi Patel", role: "Frontend Engineer", bio: "Designs smooth, accessible data visualizations.", twitter: "@ravip" },
  ];

  const values = [
    { title: "Transparency", desc: "Open model introspection, make ML understandable." },
    { title: "User-first", desc: "Design for researchers and creators who need clarity." },
    { title: "Practicality", desc: "Tools that solve real debugging and analysis problems." },
  ];

  const timeline = [
    { year: "2024", label: "Project started — prototyping audio-CNN visualizer." },
    { year: "2025", label: "Public alpha — upload, visualize, and inspect models." },
    { year: "2026", label: "Roadmap — collaborative features and plugin support." },
  ];

  return (
    <main className="min-h-screen bg-linear-to-b from-white to-stone-50 text-stone-900 antialiased">
      <div className="relative flex justify-center z-10 px-6 py-5 bg-linear-to-b from-stone-50 via-white to-stone-100 text-stone-900">
        <header className="flex w-[96%] fixed items-center justify-between py-3 px-4 bg-white z-50 rounded-2xl shadow-sm mx-auto" style={{marginTop: '6px'}}>
          <div className="flex items-center gap-4">
            <div className="w-30 h-10 rounded-full flex items-center justify-center overflow-hidden">
              <Link href={'/'}>
                <Image
                  src={'/Logo_transparent.png'}
                  height={400}
                  width={200}
                  alt="Logo"
                />
              </Link>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-4 text-xs text-white/90 tracking-wider">
            <a className="px-4 py-2 rounded-full bg-black/5 tracking-tight font-mono text-[0.9rem] font-medium hover:bg-white/10 flex text-black items-center gap-2" href="/model">ECHONURA AI</a>
            <a className="px-4 py-2 rounded-full bg-black/5 tracking-tight font-mono text-[0.9rem] font-medium text-black hover:bg-white/10" href="/features">FEATURES</a>
            <a className="px-4 py-2 rounded-full bg-black/5 tracking-tight font-mono text-[0.9rem] font-medium text-black hover:bg-white/10" href="/about">ABOUT</a>
          </nav>

          <div className="flex items-center gap-3">
            <RevealButton onClick={() => router.push('https://shortzyai.vercel.app')} />
          </div>
        </header>
      </div>
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl sm:text-5xl font-extrabold">About Echonura AI</h1>
          <p className="mt-4 text-lg text-stone-600 max-w-3xl">
            Echonura is a lightweight suite of tools for visualizing and understanding audio neural
            networks. We focus on interpretable visualizations, practical debugging workflows, and
            building features researchers actually use.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-6">
            <div className="rounded-2xl bg-white p-6 shadow border flex-1">
              <h3 className="font-semibold">Mission</h3>
              <p className="mt-2 text-sm text-stone-600">Democratize audio model introspection and make ML explainability approachable.</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow border flex-1">
              <h3 className="font-semibold">Where we work</h3>
              <p className="mt-2 text-sm text-stone-600">Remote-first, distributed team across time zones. We collaborate async and over short calls.</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-stone-500">
                <MapPin className="w-4 h-4" /> Distributed
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow border">
              <h3 className="font-semibold">Our values</h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {values.map((v) => (
                  <div key={v.title} className="rounded-xl p-4 bg-stone-50 border">
                    <h4 className="font-medium">{v.title}</h4>
                    <p className="mt-2 text-sm text-stone-600">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow border">
              <h3 className="font-semibold">Roadmap & timeline</h3>
              <div className="mt-4 space-y-4">
                {timeline.map((t) => (
                  <div key={t.year} className="flex items-start gap-4">
                    <div className="w-16 text-stone-700 font-mono">{t.year}</div>
                    <div>
                      <div className="font-medium">{t.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow border">
              <h3 className="font-semibold">Tech stack</h3>
              <p className="mt-2 text-sm text-stone-600">React, Next.js, Tailwind CSS, Framer Motion, PyTorch / TensorFlow backend for model inference.</p>

              <div className="mt-4">
                <div className="flex items-center gap-2 text-sm text-stone-700">
                  <Layers className="w-4 h-4" />
                  Modular visualizer pipeline
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow border">
              <h3 className="font-semibold">Team</h3>
              <div className="mt-4 space-y-3">
                {team.map((m) => {
                  const initial = ((m.name.split(" ")[0] ?? m.name)[0] ?? "?").toUpperCase();
                  return (
                    <div key={m.name} className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">{initial}</div>
                      <div>
                        <div className="font-medium">{m.name}</div>
                        <div className="text-sm text-stone-500">{m.role}</div>
                        <div className="text-xs text-stone-400 mt-1">{m.bio}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow border">
              <h3 className="font-semibold">Contact</h3>
              <p className="mt-2 text-sm text-stone-600">Want to collaborate or report a bug? Reach out.</p>
              <div className="mt-4 flex items-center gap-3">
                <a href="mailto:parthbansal2374@gmail.com" className="inline-flex items-center gap-2 text-sm text-stone-700 hover:underline"><Mail className="w-4 h-4" /> parthbansal2374@gmail.com</a>
                <a href="https://github.com/parth2374" className="inline-flex items-center gap-2 text-sm text-stone-700 hover:underline"><Github className="w-4 h-4" /> GitHub</a>
              </div>
            </div>
          </aside>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-12 text-center">
          <p className="text-sm text-stone-500">Echonura AI © {new Date().getFullYear()} — Built with curiosity.</p>
        </motion.div>
      </section>
    </main>
  );
}