import { ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const ComingSoon = ({
  message = 'We are preparing something special for you.',
}) => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#151515]">
      {/* ================= Background ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Center glow */}
        <div className="absolute left-1/2 top-[45%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6a84a]/10 blur-[100px] sm:h-96 sm:w-96" />

        {/* Top left glow */}
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#d6a84a]/5 blur-[90px]" />

        {/* Bottom right glow */}
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#d6a84a]/5 blur-[100px]" />
      </div>

      {/* ================= Decorative Lines ================= */}
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-[5%] top-[25%] h-px w-16 bg-[#d6a84a]/30 sm:w-28" />

        <span className="absolute right-[5%] top-[30%] h-px w-12 bg-[#d6a84a]/30 sm:w-24" />

        <span className="absolute bottom-[25%] left-[8%] h-px w-10 bg-[#d6a84a]/30 sm:w-20" />

        <span className="absolute bottom-[20%] right-[8%] h-px w-16 bg-[#d6a84a]/30 sm:w-28" />
      </div>

      {/* ================= Corner Borders ================= */}
      <div className="pointer-events-none absolute left-4 top-4 h-12 w-12 border-l border-t border-[#d6a84a]/25 sm:left-6 sm:top-6 sm:h-16 sm:w-16" />

      <div className="pointer-events-none absolute right-4 top-4 h-12 w-12 border-r border-t border-[#d6a84a]/25 sm:right-6 sm:top-6 sm:h-16 sm:w-16" />

      <div className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 border-b border-l border-[#d6a84a]/25 sm:bottom-6 sm:left-6 sm:h-16 sm:w-16" />

      <div className="pointer-events-none absolute bottom-4 right-4 h-12 w-12 border-b border-r border-[#d6a84a]/25 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16" />

      {/* ================= Main Content ================= */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:pt-40">
        <div className="w-full max-w-5xl text-center">
          {/* ================= Badge ================= */}
          <div className="mb-7 flex justify-center sm:mb-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d6a84a]/35 bg-[#d6a84a]/5 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#a47724] uppercase sm:px-5 sm:text-xs">
              <Sparkles size={14} strokeWidth={1.8} />

              <span>Something New</span>
            </div>
          </div>

          {/* ================= Heading ================= */}
          <h1 className="font-semibold leading-[0.82] tracking-[-0.06em]">
            <span className="block text-[clamp(3.2rem,13vw,10rem)] text-[#171717]">
              COMING
            </span>

            <span className="block bg-gradient-to-r from-[#a47724] via-[#d6a84a] to-[#a47724] bg-clip-text text-[clamp(3.2rem,13vw,10rem)] text-transparent">
              SOON
            </span>
          </h1>

          {/* ================= Divider ================= */}
          <div className="my-8 flex items-center justify-center gap-3 sm:my-10 sm:gap-4">
            <span className="h-px w-10 bg-[#d6a84a]/40 sm:w-28" />

            <span className="h-2 w-2 rotate-45 border border-[#d6a84a] bg-[#d6a84a]/10" />

            <span className="h-px w-10 bg-[#d6a84a]/40 sm:w-28" />
          </div>

          {/* ================= Description ================= */}
          <div className="mx-auto max-w-xl px-2">
            <p className="text-sm leading-6 text-black/55 sm:text-base sm:leading-7">
              {message}
            </p>

            <p className="mt-2 text-xs text-black/35 sm:text-sm">
              Our team is working behind the scenes.
            </p>
          </div>

          {/* ================= Button ================= */}
          <div className="mt-9 sm:mt-10">
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 border border-[#d6a84a] px-6 py-3 text-xs font-semibold tracking-wide text-[#a47724] transition-all duration-300 hover:bg-[#d6a84a] hover:text-white sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              <span>Back to Home</span>
            </Link>
          </div>

          {/* ================= Bottom Text ================= */}
          <div className="mt-16 sm:mt-20">
            <p className="text-[9px] font-medium tracking-[0.35em] text-black/25 uppercase sm:text-[10px]">
              Stay Tuned
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ComingSoon;
