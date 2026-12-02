import { ArrowDownRight } from 'lucide-react'

import { MotionDiv, MotionH1, MotionP } from '../lib/motion'
import { EmailBtn } from './EmailBtn'
import { ResumeBtn } from './ResumeBtn'

export const Hero = () => {
  return (
    <section id="home" className="hero-surface mx-auto max-w-6xl scroll-mt-28 pt-36 sm:pt-28">
      <div className="grid min-h-[calc(100vh-9rem)] grid-cols-[2fr_1fr] content-center gap-12 pb-16 md:grid-cols-1 md:gap-10 sm:min-h-0 sm:pb-12">
        <div>
          <MotionDiv
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mono-label mb-7 flex items-center gap-3"
          >
            <span className="h-2 w-2 bg-target" />
            <span className="text-text">PARAS MAHLA</span> <span className="opacity-50">/</span> FULL-STACK DEVELOPER
          </MotionDiv>
          <MotionH1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="display-type max-w-4xl text-[clamp(3rem,9vw,8.5rem)]"
          >
            SOFTWARE
            <br />
            <span className="text-target">MADE</span>
            <br />
            USEFUL.
          </MotionH1>
          <MotionP
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 max-w-xl text-xl leading-relaxed sm:mt-7 sm:text-lg"
          >
            I build clear, useful web products.
          </MotionP>
          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <EmailBtn />
            <ResumeBtn />
          </MotionDiv>
        </div>

        <MotionDiv
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col justify-between border-l pl-7 md:flex-row md:items-end md:border-l-0 md:border-t md:pt-5 md:pl-0"
        >
          <div className="space-y-4">
            <div className="mono-label text-blue">PROFILE / 01</div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t pt-4 text-sm">
              <dt className="opacity-55">Focus</dt><dd>Product engineering</dd>
              <dt className="opacity-55">Based</dt><dd>India</dd>
              <dt className="opacity-55">Status</dt><dd>Open to select work</dd>
            </dl>
          </div>
          <a href="#projects" className="group mt-10 flex items-center gap-3 self-start text-sm font-semibold md:mt-0">
            View selected work <ArrowDownRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
        </MotionDiv>
      </div>
      <div className="rule flex items-center justify-between py-4 opacity-60">
        <span className="mono-label">01 / PORTFOLIO</span>
        <span className="mono-label">2026 — INDEPENDENT DEVELOPER</span>
      </div>
    </section>
  )
}
