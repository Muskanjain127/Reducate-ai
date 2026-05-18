export default function FeatureCard() {
  return (
    <section
      id="programs"
      className="py-20 bg-slate-900/30 border-t border-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase block mb-2">
            Our Specialized Track
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Immersive Full-Stack Curriculums
          </h2>
          <p className="text-slate-400 mt-4 text-sm md:text-base">
            Comprehensive engineering paths crafted precisely for the current
            tech layer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-purple-500/40 transition-all group duration-300">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
              ⚛️
            </div>
            <h3 className="text-lg font-bold mb-3 text-slate-100">
              Frontend Engineering
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Master React, Next.js App Router, and Tailwind CSS. Craft
              pixel-perfect dashboards and fluid responsive design layouts with
              clean semantics.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-cyan-500/40 transition-all group duration-300">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
              🗄️
            </div>
            <h3 className="text-lg font-bold mb-3 text-slate-100">
              Backend & Architectures
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Build high-throughput Node.js APIs, design flexible MongoDB
              schemas, secure data models using complex JWT validation matrices,
              and manage sessions safely.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-pink-500/40 transition-all group duration-300">
            <div className="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
              ⚙️
            </div>
            <h3 className="text-lg font-bold mb-3 text-slate-100">
              DevOps & Scale
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Automate your system build operations. Deep-dive into optimized
              application deployment, serverless scaling layers, edge
              integrations, and cloud hosting pools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
