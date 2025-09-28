"use client";

import React from "react";

export default function DarkLandingPage() {
  return (
    <main className="min-h-screen bg-black text-slate-200 font-sans">
      {/* Background glow + noise */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#0ea5a4] to-[#7c3aed] opacity-10 blur-3xl animate-slowFloat"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#06b6d4] to-[#8b5cf6] opacity-8 blur-3xl animate-slowFloatReverse"></div>
        <div className="absolute inset-0 bg-[url('/patterns/noise.png')] opacity-5 pointer-events-none"></div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-black/30 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-tr from-[#06b6d4] to-[#7c3aed] flex items-center justify-center text-black font-semibold">DV</div>
            <div>
              <div className="text-sm font-semibold">DarkVault</div>
              <div className="text-xs text-slate-400 -mt-0.5">Cyber Aesthetic</div>
            </div>
          </div>

          <nav aria-label="Main" className="hidden sm:flex gap-6 items-center text-sm">
            <a href="#about" className="hover:text-white link-underline">About</a>
            <a href="#features" className="hover:text-white link-underline">Features</a>
            <a href="#contact" className="hover:text-white link-underline">Contact</a>
            <button className="ml-3 px-3 py-1 rounded-md bg-gradient-to-r from-[#06b6d4] to-[#7c3aed] text-black text-sm font-medium hover:brightness-95 transition">Get Started</button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#7c3aed]">
            DarkVault — Neon Cyber UI
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-prose">
            A moody, cyberpunk inspired landing page design. Clean CTA, neon accents, and a modern dark aesthetic for portfolios, product landing pages, or creative showcases.
          </p>

          <div className="mt-8 flex gap-3 items-center">
            <a href="#features" className="inline-block px-5 py-3 rounded-lg bg-[#0ea5a4] text-black font-semibold shadow hover:scale-[1.02] transition">Explore</a>
            <button className="px-5 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-white/3 transition">Live Demo</button>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="card-ghost">
              <div className="text-xs text-slate-400">Uptime</div>
              <div className="font-mono font-semibold">99.99%</div>
            </div>
            <div className="card-ghost">
              <div className="text-xs text-slate-400">Latency</div>
              <div className="font-mono font-semibold">34ms</div>
            </div>
            <div className="card-ghost">
              <div className="text-xs text-slate-400">Encrypted</div>
              <div className="font-mono font-semibold">AES-256</div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-black/60 to-white/2 p-6 shadow-lg">
            <div className="mb-4 text-xs text-slate-400">Live Console</div>
            <div className="bg-[#071122] rounded-md p-4 font-mono text-sm leading-relaxed text-[#cbd5e1] h-56 overflow-auto">
              <code>
                <p className="text-[#60a5fa]"> system.init()</p>
                <p> connecting to vault...</p>
                <p className="text-[#34d399]">✔ connection established</p>
                <p> fetching assets...</p>
                <p className="text-[#fca5a5]">! warning: outdated certificate</p>
                <p> deploying neon-ui theme</p>
                <p className="text-[#34d399]">✔ done</p>
                <p>&nbsp;</p>
                <p className="text-slate-400">Tip: press <span className="bg-slate-800 px-1 rounded">Ctrl</span> + <span className="bg-slate-800 px-1 rounded">K</span> to quick search.</p>
              </code>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="px-3 py-2 rounded-md bg-[#7c3aed] text-black font-medium">Open Vault</button>
              <button className="px-3 py-2 rounded-md border border-slate-700 text-slate-300">Docs</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-100 mb-6">Features</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="feature-card">
            <div className="text-xl font-semibold text-[#7c3aed]">Neon UI</div>
            <p className="text-slate-400 mt-2">Vibrant gradients with subtle glow and smooth interactions.</p>
          </div>
          <div className="feature-card">
            <div className="text-xl font-semibold text-[#06b6d4]">Console Style</div>
            <p className="text-slate-400 mt-2">Monospaced console blocks for logs, terminal look and feel.</p>
          </div>
          <div className="feature-card">
            <div className="text-xl font-semibold text-[#f97316]">Micro Animations</div>
            <p className="text-slate-400 mt-2">Soft hover and motion for modern UX.</p>
          </div>
        </div>
      </section>

      {/* About / Contact */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 items-center">
          <div>
            <h3 className="text-xl font-bold">About DarkVault</h3>
            <p className="mt-3 text-slate-400">
              DarkVault is a design motif — an aesthetic you can use to launch portfolios, product pages, or themes with a cyberpunk, neon style.
            </p>
            <ul className="mt-4 space-y-2 text-slate-400">
              <li>• Modern gradients & neon accents</li>
              <li>• Accessible contrast and keyboard-friendly UI</li>
              <li>• Tailwind-first styling — easy to customize</li>
            </ul>
          </div>

          <form id="contact" className="bg-[#071122] p-6 rounded-xl border border-slate-800">
            <label className="text-sm text-slate-400">Your email</label>
            <input className="w-full mt-2 p-2 rounded bg-transparent border border-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#06b6d4]" placeholder="you@example.com" />
            <label className="text-sm text-slate-400 mt-4 block">Message</label>
            <textarea className="w-full mt-2 p-2 rounded bg-transparent border border-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]" rows={4} placeholder="Say hi..."></textarea>
            <div className="mt-4 flex gap-3">
              <button type="button" className="px-4 py-2 rounded bg-[#06b6d4] text-black font-semibold">Send</button>
              <button type="reset" className="px-4 py-2 rounded border border-slate-700 text-slate-300">Reset</button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 text-sm text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} DarkVault. All rights reserved.</div>
          <div className="flex gap-4">
            <a className="text-slate-400 hover:text-white">Twitter</a>
            <a className="text-slate-400 hover:text-white">GitHub</a>
            <a className="text-slate-400 hover:text-white">Docs</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
