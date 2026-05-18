"use client"
import Navbar from './components/navbar';
import Hero from './components/hero';
import Featurecard from './components/featurecard';
import Testimonials from './components/testimonilies';
import About from './components/about';
import CAT from './components/cat';
import Footer from './components/footer'
export default function App() {
  return (
        <div className="bg-slate-950 text-slate-100 min-h-screen font-sans overflow-x-hidden antialiased selection:bg-purple-500 selection:text-white">

      <Navbar />
      <Hero />
      <About/>
      <Featurecard />
      <Testimonials />
      <CAT/>
      <Footer/>
    </div>
  );
}