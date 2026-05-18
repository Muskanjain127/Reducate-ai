import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
            Reducate.ai
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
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

        <div className="hidden md:block">
          <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-sm font-semibold rounded-lg transition-all shadow-md shadow-purple-500/10">
            Book A Demo
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
className="text-white text-2xl font-bold p-2 md:hidden"
>
  {isMenuOpen ? '✕' : '☰'}        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-slate-900 flex flex-col gap-4 text-center pb-2">
          <a
            href="#about"
            onClick={() => setIsMenuOpen(false)}
            className="text-slate-300 hover:text-purple-400 py-1"
          >
            About
          </a>
          <a
            href="#programs"
            onClick={() => setIsMenuOpen(false)}
            className="text-slate-300 hover:text-purple-400 py-1"
          >
            Programs
          </a>
          <a
            href="#features"
            onClick={() => setIsMenuOpen(false)}
            className="text-slate-300 hover:text-purple-400 py-1"
          >
            Features
          </a>

          <a
            href="#testimonials"
            onClick={() => setIsMenuOpen(false)}
            className="text-slate-300 hover:text-purple-400 py-1"
          >
            Testimonials
          </a>
          <button className="mx-auto w-full max-w-[200px] px-5 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg text-sm font-semibold">
            Join Now
          </button>
        </div>
      )}
    </nav>
  );
}
