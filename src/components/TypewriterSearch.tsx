// 'use client'

// import { ArrowUp } from "lucide-react";
// import React, { useEffect, type JSX } from "react";

// export function TypewriterSearch(): JSX.Element {
//   const placeholders = [
//     "Upload an audio file and analyze it.",
//     "Show the spectrogram of this sound.",
//     "Explain the top predictions for my audio.",
//     "Visualize all CNN feature maps.",
//     "Compare two audio segments.",
//     "Detect the primary sound in this clip.",
//     "Show the waveform and duration.",
//     "Identify background noise in my recording.",
//     "Explain what the model 'heard'.",
//     "Highlight the most activated filters.",
//     "Show intermediate convolution outputs.",
//     "Is this audio similar to a dog bark?",
//     "Classify this environment sound.",
//     "Extract key acoustic patterns.",
//     "Give me a layer-by-layer breakdown."
//   ];

//   const [text, setText] = React.useState("");
//   const [index, setIndex] = React.useState(0);
//   const [isDeleting, setIsDeleting] = React.useState(false);

//   useEffect(() => {
//     const typingSpeed = isDeleting ? 40 : 70;
//     const fullText = placeholders[index];

//     const handler = window.setTimeout(() => {
//       setText((prev) => {
//         const next = isDeleting
//           // @ts-expect-error - error which I don't know
//           ? fullText.substring(0, prev.length - 1)
//           // @ts-expect-error - error which I don't know
//           : fullText.substring(0, prev.length + 1);
//         return next;
//       });

//       // when typing finishes, pause then start deleting
//       if (!isDeleting && text === fullText) {
//         window.setTimeout(() => setIsDeleting(true), 900);
//       }

//       // when deleting finishes, move to next placeholder
//       if (isDeleting && text === "") {
//         setIsDeleting(false);
//         setIndex((i) => (i + 1) % placeholders.length);
//       }
//     }, typingSpeed);

//     return () => window.clearTimeout(handler);
//   }, [text, isDeleting, index]);

//   // @ts-expect-error - error which I don't know
//   const ariaText = text || placeholders[index].slice(0, 1);

//   return (
//     <div className="relative rounded-full bg-white/10 px-6 mt-10 py-6 shadow-xl ring-1 ring-white/10 backdrop-blur-sm">
//       <input
//         className="w-full bg-transparent text-lg text-white placeholder-stone-200/80 outline-none"
//         placeholder={text + (isDeleting ? "" : " ")}
//         aria-label={ariaText}
//         aria-describedby="search-hint"
//       />

//       <button className="absolute top-1/2 right-2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/10">
//         <ArrowUp />
//       </button>

//       <span id="search-hint" className="sr-only" aria-live="polite">
//         {placeholders[index]}
//       </span>
//     </div>
//   );
// }

'use client'

import { ArrowUp } from "lucide-react";
import React, { useEffect, type JSX } from "react";

const PLACEHOLDERS = [
  "Upload an audio file and analyze it.",
  "Show the spectrogram of this sound.",
  "Explain the top predictions for my audio.",
  "Visualize all CNN feature maps.",
  "Compare two audio segments.",
  "Detect the primary sound in this clip.",
  "Show the waveform and duration.",
  "Identify background noise in my recording.",
  "Explain what the model 'heard'.",
  "Highlight the most activated filters.",
  "Show intermediate convolution outputs.",
  "Is this audio similar to a dog bark?",
  "Classify this environment sound.",
  "Extract key acoustic patterns.",
  "Give me a layer-by-layer breakdown."
];

export function TypewriterSearch(): JSX.Element {
  const [text, setText] = React.useState("");
  const [index, setIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 40 : 70;
    const fullText = PLACEHOLDERS[index] ?? "";

    const handler = window.setTimeout(() => {
      setText((prev) => {
        return isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1);
      });

      if (!isDeleting && text === fullText) {
        window.setTimeout(() => setIsDeleting(true), 900);
      }

      if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % PLACEHOLDERS.length);
      }
    }, typingSpeed);

    return () => window.clearTimeout(handler);
  }, [text, isDeleting, index]);

  const ariaText = text || (PLACEHOLDERS[index] ?? "").slice(0, 1);

  return (
    <div className="relative rounded-full bg-white/10 px-6 mt-10 py-6 shadow-xl ring-1 ring-white/10 backdrop-blur-sm">
      <input
        className="w-full bg-transparent text-lg text-white placeholder-stone-200/80 outline-none"
        placeholder={text + (isDeleting ? "" : " ")}
        aria-label={ariaText}
        aria-describedby="search-hint"
      />

      <button className="absolute top-1/2 right-2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/10">
        <ArrowUp />
      </button>

      <span id="search-hint" className="sr-only" aria-live="polite">
        {PLACEHOLDERS[index]}
      </span>
    </div>
  );
}