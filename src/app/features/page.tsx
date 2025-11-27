"use client";
import React from "react";
import { motion } from "framer-motion";
import { Eye, Zap, SlidersHorizontal, Database, Cpu, Layers } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import RevealButton from "~/components/RevealButton";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Features() {
  const router = useRouter()
  const features = [
    {
      title: "Interactive Visualizations",
      desc: "Explore feature maps, activations, and embeddings with live controls and zoomable views.",
      icon: <Eye className="w-6 h-6" />,
      tag: "Visualizer",
    },
    {
      title: "Explainability Tools",
      desc: "Grad-CAM, channel attribution, and aggregation views for model debugging and insight.",
      icon: <Layers className="w-6 h-6" />,
      tag: "Explain",
    },
    {
      title: "Realtime Inference",
      desc: "Run quick CPU/GPU inference locally or on a hosted backend and inspect layer-wise outputs.",
      icon: <Cpu className="w-6 h-6" />,
      tag: "Realtime",
    },
    {
      title: "Data & Export",
      desc: "Export feature maps, save snapshots, and download embeddings for downstream analysis.",
      icon: <Database className="w-6 h-6" />,
      tag: "Data",
    },
    {
      title: "Preset Pipelines",
      desc: "Prebuilt preprocessing and augmentation pipelines (mel, log-mel, spec-augment).",
      icon: <Zap className="w-6 h-6" />,
      tag: "Pipeline",
    },
    {
      title: "Custom Controls",
      desc: "Adjust receptive field, layer selection, and aggregation functions to probe behavior.",
      icon: <SlidersHorizontal className="w-6 h-6" />,
      tag: "Control",
    },
  ];

  return (
    <section className="bg-linear-to-b from-white to-stone-50">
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
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="text-center max-w-2xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl font-semibold">
            Features you’ll actually use
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }} className="mt-4 text-stone-600">
            Echonura provides practical tools for inspecting audio neural networks, from quick debugging to deep-dive analysis.
          </motion.p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="rounded-full bg-stone-100 px-3 py-1 text-sm text-black font-medium">All</div>
          <div className="rounded-full bg-white px-3 py-1 text-sm text-stone-600">Visualizer</div>
          <div className="rounded-full bg-white px-3 py-1 text-sm text-stone-600">Explain</div>
          <div className="rounded-full bg-white px-3 py-1 text-sm text-stone-600">Realtime</div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl border bg-white p-6 shadow hover:shadow-lg transition-transform"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-black p-3 flex items-center justify-center">{f.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-stone-700">{f.title}</h3>
                    <div className="text-xs text-stone-500 font-mono px-2 py-1 rounded">{f.tag}</div>
                  </div>
                  <p className="mt-3 text-sm text-stone-600">{f.desc}</p>

                  <div className="mt-4 flex items-center gap-3">
                    <button onClick={() => router.push('/')} className="inline-flex cursor-pointer items-center gap-2 text-sm rounded-md px-3 py-2 bg-stone-900 text-white font-medium shadow hover:scale-[1.01] transition-transform">
                      Try demo
                    </button>
                    <a className="text-sm text-stone-600 underline cursor-pointer hover:no-underline" onClick={() => router.push('/model')}>Learn more</a>
                  </div>
                </div>
              </div>

              {/* subtle floating accent */}
              <div className="pointer-events-none absolute -right-6 -top-6 opacity-10">
                <svg width="60" height="60" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="60" cy="60" r="60" fill="#7c3aed" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-linear-to-r from-stone-900 to-violet-600 text-white p-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">Build with Echonura</h3>
              <p className="mt-1 text-sm text-stone-200 max-w-xl">Integrate the visualizer into your workflow — export maps, automate snapshots, and collaborate on findings.</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => router.push('/')} className="rounded-md bg-white text-stone-900 px-4 py-2 font-medium shadow hover:scale-[1.01] cursor-pointer transition-transform">Get started</button>
              <a onClick={() => toast('We’re working on the docs. They’ll be live shortly!')} className="text-sm cursor-pointer text-white/90 underline hover:no-underline">See docs</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}