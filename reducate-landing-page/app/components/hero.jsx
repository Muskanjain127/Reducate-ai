export default function Hero() {
  return (
    <header className="relative pt-26 pb-20 md:pt-44 md:pb-24 flex items-center justify-center">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-600/20 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-cyan-600/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <span className="inline-block text-xs md:text-sm font-bold tracking-widest text-cyan-400 uppercase bg-cyan-500/10 border border-cyan-500/20 px-4 py-1.5 rounded-full mb-6 animate-pulse">
          ✨ Redefining Tech Education
        </span>
        <h1 className="text-4xl md:text-7xl font-extrabold animate-pulse tracking-tight leading-[1.1] mb-6">
          Master Full Stack with <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            AI-Powered Ecosystems
          </span>
        </h1>
        <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Don't just code. Build production-ready architectures, craft seamless
          interfaces, and accelerate your development workflow with Reducate.
        </p>
        <section className="relative  text-black-100  text-slate-900 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto px-4 w-full">
              {/* Card 1 */}
              <div className=" backdrop-blur-sm border border-slate-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-black text-purple-900 tracking-tight">
                  50+
                </h3>
                <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider mt-2">
                  Partner Institutions
                </p>
              </div>

              {/* Card 2 */}
              <div className=" backdrop-blur-sm border border-slate-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-black text-purple-900 tracking-tight">
                  100k+
                </h3>
                <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider mt-2">
                  Active Learners
                </p>
              </div>

              {/* Card 3 */}
              <div className=" backdrop-blur-sm border border-slate-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-black text-purple-900 tracking-tight">
                  10+
                </h3>
                <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider mt-2">
                  Countries
                </p>
              </div>

              {/* Card 4 */}
              <div className=" backdrop-blur-sm border border-slate-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-black text-purple-900 tracking-tight">
                  100+
                </h3>
                <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider mt-2">
                  Employees
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Blue Wavy Gradient Wave Effect */}
        </section>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#programs"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 font-semibold rounded-xl transition-all shadow-lg shadow-purple-500/20 text-center transform hover:-translate-y-0.5"
          >
            Explore Learning Paths
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold rounded-xl transition-all text-center"
          >
            Learn More ↓
          </a>
        </div>
      </div>
    </header>
  );
}
