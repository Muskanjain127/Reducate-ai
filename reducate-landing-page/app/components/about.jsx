export default function About() {
  return (
    <section id="about" className="py-10 border-t border-slate-900 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-purple-400 font-semibold tracking-wider text-sm uppercase block mb-2">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Bridge the Gap between Education and Employment!
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Reducate bridges the gap between structured academic curricula and
              rapid real-world industry changes. Inspired by comprehensive
              learning foundations, we bring you a practical, project-first
              pedagogy.
            </p>
            <p className="text-slate-400 leading-relaxed">
              We believe in clean code, robust system designs, and empowering
              engineers to create fluid digital products that impact millions
              globally.
            </p>
          </div>
          {/* Our Methodology */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-900/40 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-xl group-hover:bg-purple-500/20 transition-all"></div>
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2 text-white">
              Project-First Methodology
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Zero boring syntax lectures. Build absolute enterprise
              applications, configure complex state-management pipelines, and
              host live infrastructures starting day one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
