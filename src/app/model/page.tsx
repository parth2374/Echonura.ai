'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useRef, useState } from 'react'
import RevealButton from '~/components/RevealButton'
import { motion } from "framer-motion";
import { File, Loader, Play, Cpu } from "lucide-react";
import { toast } from 'sonner'

const images = [
  "/spectogram_image_1.png",
  "/spectogram_image_2.png",
  "/spectogram_image_3.png",
  "/spectogram_image_4.png",
  "/spectogram_image_5.png",
  "/spectogram_image_6.png",
];

type UploadState = {
file?: File | null;
name?: string | null;
loading?: boolean;
};

const Model = () => {

  const router = useRouter()
  const [upload, setUpload] = useState<UploadState>({ file: null, name: null, loading: false });
  const [spectrogram, setSpectrogram] = useState<string | null>(null);
  const vizRef = useRef<HTMLDivElement | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    if (!f) return;
    setUpload({ file: f as any, name: f.name, loading: true });

    setTimeout(() => {
      setSpectrogram("/spectrogram-placeholder.png");
      setUpload((s) => ({ ...s, loading: false }));
    }, 1400);
  }

  function scrollToViz() {
    vizRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  const modelFacts = [
    { title: "Input", desc: "Mel-spectrograms or raw waveform (preprocessed into time-frequency representation)." },
    { title: "Architecture", desc: "Convolutional Neural Network (audio-CNN) with stacked conv blocks + global pooling." },
    { title: "Outputs", desc: "Feature maps, embeddings, and class logits — visualized as heatmaps and channel activations." },
    { title: "Training Notes", desc: "Typically trained on labeled audio datasets with data augmentation (time-shift, noise, spec-augment)." },
  ];

  return (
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

      <main className="min-h-screen bg-linear-to-b from-stone-50 via-white to-stone-100 text-stone-900 antialiased">
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
                >
                  Echonura AI — Audio CNN Visualizer
                </motion.h1>
  
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="mt-6 text-lg max-w-2xl text-stone-700"
                >
                  Visualize intermediate feature maps, explore embeddings, and interactively analyze audio model behavior, built for researchers and creators who want insight into what their audio models learn.
                </motion.p>
  
                <motion.div className="mt-8 flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                  <button
                    onClick={scrollToViz}
                    className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-stone-900 text-white px-6 py-3 font-medium shadow hover:scale-[1.02] transition-transform"
                  >
                    Explore Visualizer
                  </button>
  
                  <a
                    onClick={scrollToViz}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 border border-stone-200 text-stone-800 bg-white hover:shadow-md transition"
                  >
                    <Cpu className="w-4 h-4" />
                    Model details
                  </a>
                </motion.div>
  
                <motion.div className="mt-10 grid grid-cols-2 gap-4 max-w-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                  {modelFacts.map((m, idx) => (
                    <div key={m.title} className="rounded-2xl bg-white p-4 shadow-sm border">
                      <h4 className="text-sm font-semibold">{m.title}</h4>
                      <p className="mt-2 text-sm text-stone-600">{m.desc}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
  
              {/* Right visual card */}
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 }}
                  className="relative bg-linear-to-br from-stone-800/5 to-white rounded-3xl p-6 shadow-xl border"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-stone-500">Realtime analyzer</p>
                      <p className="mt-1 font-medium text-stone-900">Upload WAV → visualize feature maps</p>
                    </div>
                    <div className="text-sm text-stone-400">v0.1</div>
                  </div>
  
                  <div className="mt-6">
                    <div className="rounded-xl overflow-hidden bg-black/5 border">
                      <div className="flex items-center justify-between px-4 py-3 bg-white/50">
                        <div className="text-xs text-stone-600">Input</div>
                        <div className="text-xs text-stone-500">Spectrogram</div>
                      </div>
  
                      <div className="h-48 flex items-center justify-center bg-linear-to-t from-stone-100 to-white">
                        <Image
                          src={'/image_1.png'}
                          alt='Spectogram'
                          height={300}
                          width={420}
                          className='rounded-xl'
                        />
                      </div>
                    </div>
  
                    <div className="mt-4 flex items-center gap-3">
                      <label className="relative inline-block">
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={handleFileChange}
                          className="absolute inset-0 w-full cursor-pointer opacity-0"
                        />
  
                        <div className="inline-flex items-center gap-2 rounded-md bg-stone-900 text-white px-4 py-2 shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
                          <File className="w-4 h-4" />
                          <span className="text-sm">Choose file</span>
                        </div>
                      </label>
  
                      <div className="rounded-md px-3 py-2 bg-white border shadow-sm text-sm text-stone-600">
                        {upload.loading ? (
                          <div className="inline-flex items-center gap-2">
                            <Loader className="w-4 h-4 animate-spin" /> Analyzing
                          </div>
                        ) : upload.name ? (
                          upload.name
                        ) : (
                          "No file"
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
  
          {/* Decorative shapes */}
          <svg className="absolute -left-40 top-0 opacity-10" width="420" height="420" viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="210" cy="210" r="210" fill="url(#g)" />
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7c3aed" stopOpacity="0.25" />
                <stop offset="1" stopColor="#06b6d4" stopOpacity="0.15" />
              </linearGradient>
            </defs>
          </svg>
        </section>
  
        {/* VISUALIZATION AREA */}
        <section ref={vizRef} className="max-w-7xl mx-auto px-6 py-4" id="visualizer">
          <motion.h2 className="text-3xl font-semibold" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            Visualizer & Model Insights
          </motion.h2>
  
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: spectrogram / canvas */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
              <div className="rounded-2xl bg-white border shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Spectrogram</h3>
                    <p className="text-sm text-stone-500">Preview of the input used for the CNN.</p>
                  </div>
                  <div className="text-sm text-stone-400">Realtime • Interactive</div>
                </div>
  
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg overflow-hidden bg-black/5 border h-64 flex items-center justify-center">
                    <Image
                      src={'/spectogram_image_final.png'}
                      alt='Spectogram'
                      width={350}
                      height={400}
                      className='bg-cover rounded-lg h-[90%]'
                    />
                  </div>
  
                  <div className="rounded-lg overflow-hidden bg-black/5 border h-64 flex flex-col">
                    <div className="p-4 flex-1 flex items-center justify-center"> 
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-sm font-medium">Feature Maps</div>
                          <div className="text-xs text-stone-400">channels • activation</div>
                        </div>
  
                        <div className="grid grid-cols-3 gap-2">
                          {images.map((src, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.08 * i }}
                              className="h-20 w-full rounded overflow-hidden border shadow-sm"
                            >
                              <Image
                                src={src}
                                alt={`feature-${i}`}
                                width={300}
                                height={200}
                                className="h-full w-full object-cover"
                              />
                            </motion.div>
                          ))}
                        </div>
  
                      </div>
                    </div>
  
                    <div className="p-3 border-t bg-white/50 flex items-center justify-between">
                      <div className="text-sm text-stone-600">Aggregation</div>
                      <div className="text-sm text-stone-800 font-medium">Global Avg Pooling</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
  
            {/* Right: model card + controls */}
            <motion.aside initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="space-y-6">
              <div className="rounded-2xl bg-white border p-6 shadow">
                <h4 className="font-medium">Model Summary</h4>
                <p className="mt-2 text-sm text-stone-600">A compact audio-CNN that operates on time-frequency inputs. Use this card to tweak inference and visualize internals.</p>
  
                <div className="mt-4 grid grid-cols-1 gap-3">
                  <div className="flex items-center justify-between text-sm text-stone-700">
                    <div>Layers</div>
                    <div className="font-medium">Conv × 8</div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-700">
                    <div>Params</div>
                    <div className="font-medium">~1.2M</div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-700">
                    <div>Latency</div>
                    <div className="font-medium">~18ms (cpu)</div>
                  </div>
                </div>
  
                <div className="mt-4">
                  <button onClick={() => router.push('/')} className="w-full cursor-pointer inline-flex items-center justify-center gap-3 rounded-md bg-stone-900 text-white px-4 py-2 font-medium shadow hover:scale-[1.01] transition-transform">
                    <Play className="w-4 h-4" /> Run demo
                  </button>
                </div>
              </div>
  
              <div className="rounded-2xl bg-white border p-6 shadow">
                <h4 className="font-medium">Explainability tools</h4>
                <p className="mt-2 text-sm text-stone-600">Toggle different visualizations used to debug model behaviour.</p>
  
                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="h-4 w-4" />
                    <span className="text-sm">Show channel activations</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="h-4 w-4" />
                    <span className="text-sm">Show attribution map (gradCAM)</span>
                  </label>
                </div>
              </div>
  
              <div className="rounded-2xl bg-white border p-6 shadow">
                <h4 className="font-medium">Model tips</h4>
                <ul className="mt-3 text-sm text-stone-600 space-y-2 list-disc list-inside">
                  <li>Use mel-spectrograms with 64-128 bins for compact inputs.</li>
                  <li>SpecAugment and noise augmentation improve robustness.</li>
                  <li>Visualize early-layer maps to ensure low-level features are captured.</li>
                </ul>
              </div>
            </motion.aside>
          </div>
        </section>
  
        {/* CTA FOOTER */}
        <footer className="bg-white rounded-lg py-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xl font-semibold">Try Echonura AI</div>
              <div className="text-sm text-stone-600">Upload an audio sample and explore model internals.</div>
            </div>
  
            <div className="flex items-center gap-3">
              <button onClick={scrollToViz} className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-stone-900 text-white px-4 py-2 font-medium shadow hover:scale-[1.01] transition-transform">
                Get started
              </button>
              <a onClick={() => toast('We’re working on the docs. They’ll be live shortly!')} className="text-sm cursor-pointer text-stone-600">Docs</a>
            </div>
          </div>
        </footer>
      </main>
      
    </div>
  )
}

export default Model