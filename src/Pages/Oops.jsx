import { AlertTriangle, ArrowLeft, Home, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const Oops = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#151515]">
      {/* ================= Background Glow ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6a84a]/10 blur-[110px] sm:h-[450px] sm:w-[450px]" />

        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#d6a84a]/5 blur-[90px]" />

        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#d6a84a]/5 blur-[100px]" />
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
          {/* ================= Icon ================= */}
          <div className="mb-7 flex justify-center sm:mb-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d6a84a]/35 bg-[#d6a84a]/5 text-[#b88932] sm:h-16 sm:w-16">
              <AlertTriangle size={25} strokeWidth={1.5} />
            </div>
          </div>

          {/* ================= OOPS ================= */}
          <h1 className="font-semibold leading-[0.8] tracking-[-0.07em]">
            <span className="block text-[clamp(6rem,22vw,15rem)] text-[#171717]">
              Oops
            </span>
          </h1>

          {/* ================= Divider ================= */}
          <div className="my-7 flex items-center justify-center gap-3 sm:my-9 sm:gap-4">
            <span className="h-px w-10 bg-[#d6a84a]/40 sm:w-28" />

            <span className="h-2 w-2 rotate-45 border border-[#d6a84a] bg-[#d6a84a]/10" />

            <span className="h-px w-10 bg-[#d6a84a]/40 sm:w-28" />
          </div>

          {/* ================= Heading ================= */}
          <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
            Something Went Wrong
          </h2>

          {/* ================= Description ================= */}
          <p className="mx-auto mt-4 max-w-md px-2 text-sm leading-6 text-black/50 sm:text-base sm:leading-7">
            Something unexpected happened while loading this page. Please try
            again or return to the homepage.
          </p>

          {/* ================= Buttons ================= */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row">
            {/* Try Again */}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#d6a84a] bg-[#d6a84a] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#b88932] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <RefreshCw
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-500 group-hover:rotate-180"
              />

              <span>Try Again</span>
            </button>

            {/* Home */}
            <Link
              to="/"
              className="group inline-flex w-full items-center justify-center gap-2.5 border border-black/15 px-6 py-3 text-xs font-semibold tracking-wide text-[#555] transition-all duration-300 hover:border-[#d6a84a] hover:text-[#a47724] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <Home size={16} strokeWidth={1.8} />

              <span>Go to Home</span>
            </Link>

            {/* Go Back */}
            <button
              type="button"
              onClick={() => window.history.back()}
              className="group inline-flex w-full items-center justify-center gap-2.5 border border-black/15 px-6 py-3 text-xs font-semibold tracking-wide text-[#555] transition-all duration-300 hover:border-[#d6a84a] hover:text-[#a47724] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              <span>Go Back</span>
            </button>
          </div>

          {/* ================= Bottom Text ================= */}
          <div className="mt-14 sm:mt-20">
            <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-black/25 sm:text-[10px]">
              Application Error
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Oops;
