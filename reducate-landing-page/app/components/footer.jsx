export default function Footer() {
  return (
    <footer className="border-t border-slate-900 py-12 bg-slate-950 text-slate-500 text-xs md:text-sm">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-lg font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent block mb-2">
            Reducate.ai
          </span>
          <p className="text-slate-600">
            Join the Reducate.ai revolution and empower your learning journey
            with cutting-edge AI tools and personalized experiences.
          </p>
        </div>
        <div className="flex gap-6 text-slate-400 font-medium">
          <a href="#about" className="hover:text-purple-400 transition-colors">
            About
          </a>
          <a
            href="#programs"
            className="hover:text-purple-400 transition-colors"
          >
            Programs
          </a>
          <a
            href="#testimonials"
            className="hover:text-purple-400 transition-colors"
          >
            Testimonials
          </a>
        </div>
      </div>
    </footer>
  );
}
