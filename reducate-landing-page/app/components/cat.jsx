export default function CAT() {
  return (
    <section className="py-20 border-t border-slate-900 relative overflow-hidden bg-gradient-to-b from-slate-950 to-purple-950/20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-purple-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          Ready to Build the Modern Web?
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
          Get access to rigorous developer tracks and craft industry-standard
          code architectures starting now.
        </p>
        <button className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl transition-all shadow-xl shadow-white/5 transform hover:-translate-y-0.5">
          Get Started Instantly
        </button>
      </div>
    </section>
  );
}
