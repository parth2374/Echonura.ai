import React, { type JSX } from "react";
import Image from "next/image";
import { TypewriterSearch } from "./TypewriterSearch";
import Link from "next/link";
import RevealButton from "./RevealButton";
import { useRouter } from "next/navigation";

interface Prediction {
  class: string;
  confidence: number;
}

interface LayerData {
  shape: number[];
  values: number[][];
}

type VisualizationData = Record<string, LayerData>;

interface WaveformData {
  values: number[];
  sample_rate: number;
  duration: number;
}

interface ApiResponse {
  predictions: Prediction[];
  visualization: VisualizationData;
  input_spectrogram: LayerData;
  waveform: WaveformData;
}

interface LandingPageProps {
  vizData?: ApiResponse | null;
}

export default function LandingPage({ vizData }: LandingPageProps): JSX.Element {

  const router = useRouter()

  return (
    <main className={`${vizData ? 'min-h-screen' : 'h-screen'} bg-stone-50 relative font-sans`}>
      {/* Background hero */}
      <div
        className="absolute inset-0 w-background-video w-background-video-atom image-fill"
        data-autoplay="true"
        data-loop="true"
        data-wf-ignore="true"
        data-poster-url="https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-poster-00001.jpg"
        data-video-urls="https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-transcode.mp4,https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-transcode.webm"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover filter brightness-90"
          style={{
            backgroundImage:
              'url("https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-poster-00001.jpg")',
          }}
        >
          <source
            src="https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-transcode.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9%2F68bb73e8d95f81619ab0f106_Clouds1-transcode.webm"
            type="video/webm"
          />
        </video>

        <div className="absolute inset-0 overlay" />
      </div>

      <div className="absolute inset-0 bg-black/30" />

      {/* subtle dark overlay to improve text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent to-black" />

      {/* Page content */}
      <div className="relative flex justify-center z-10 px-6 py-5">
        {/* Top nav */}
        <header className="flex w-[96%] fixed items-center justify-between py-3 px-4 bg-white/8 backdrop-blur-md rounded-2xl shadow-sm mx-auto" style={{marginTop: '6px'}}>
          <div className="flex items-center gap-4">
            <div className="w-30 h-10 rounded-full flex items-center justify-center">
              <Link href={'/'}>
                <Image
                  src={'/Echonura_Logo_Transparent.png'}
                  height={400}
                  width={200}
                  alt="Logo"
                />
              </Link>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-4 text-xs text-white/90 tracking-wider">
            <a className="px-4 py-2 rounded-full bg-white/5 tracking-tight font-mono text-[0.9rem] font-medium hover:bg-white/10 flex items-center gap-2" href="/model">ECHONURA AI</a>
            <a className="px-4 py-2 rounded-full bg-white/5 tracking-tight font-mono text-[0.9rem] font-medium hover:bg-white/10" href="/features">FEATURES</a>
            <a className="px-4 py-2 rounded-full bg-white/5 tracking-tight font-mono text-[0.9rem] font-medium hover:bg-white/10" href="/about">ABOUT</a>
          </nav>

          <div className="flex items-center gap-3">
            <RevealButton onClick={() => router.push('https://shortzyai.vercel.app')} />
          </div>
        </header>

        {/* Hero center */}
        <section className="mt-[30%] md:mt-[15%] lg:mt-[11%] text-center text-white">
          <div className="inline-block bg-[#d7f5ff] px-4 py-1 rounded-sm font-mono text-[0.8rem] font-semibold tracking-wide text-[#2188a4]">
            INPUT FORMAT: WAV ONLY
          </div>

          <h1 className="mt-[2%] text-6xl md:text-8xl font-serif leading-tight tracking-tighter drop-shadow-md"><i>Own</i> your intelligence.</h1>

          <p className="mt-[1%] mx-auto max-w-lg text-stone-200/90">
            <p className="text-white font-medium">Echonura is your personal Audio AI engine.</p>
            <p className="text-gray-400">Visualize spectrograms, feature maps, and CNN insights—everything inside one powerful interface.</p>
          </p>

          <div className="mt-[2%]">
            <button
              className="inline-flex cursor-pointer font-mono text-sm items-center gap-3 rounded-md bg-white text-stone-900 px-6 py-3 font-medium shadow-lg hover:scale-[1.01] transition"
              onClick={() => {
                document.getElementById("target-section")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              GET STARTED →
            </button>
          </div>

          {/* big translucent search / chat input mimic */}
          <div className="mt-[2%]"><TypewriterSearch /></div>

          <p className="mt-[3%] text-stone-200/80">Analyze everything. Ask anything.</p>

          {/* Awards / badges */}
          <div className="mt-[3%] flex items-center justify-center gap-10 text-sm text-white/80">
            <Image
              src={'https://cdn.prod.website-files.com/68acbc076b672f730e0c77b9/68acd7a5e5cde3d99e192e5e_Group%2048099590.svg'}
              alt="Forbes"
              height={100}
              width={400}
            />
          </div>
        </section>

        {/* spacer to allow hero to breathe */}
        <div className="h-40" />
      </div>

      {/* bottom-right floating widget (like the small circle in screenshot) */}
      <button
        aria-label="Open"
        className="fixed bottom-6 right-6 z-20 w-14 h-14 rounded-full bg-black/80 ring-1 ring-white/10 flex items-center justify-center"
      >
        <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20" />
      </button>
    </main>
  );
}