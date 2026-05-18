export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-pink-400 font-semibold tracking-wider text-sm uppercase block mb-2">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Trusted by Builders Alike
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-10xl mx-auto">
          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-xl relative">
            <span className="absolute top-4 right-6 text-6xl text-slate-800 pointer-events-none font-serif">
              “
            </span>
            <p className="text-slate-300 italic text-sm md:text-base leading-relaxed mb-6 relative z-10">
              "I wasn't very clear about my future goals until the revised
              curriculum was introduced. It opened up a new perspective for me,
              especially the industry-focused modules. Today, I'm in a role I
              truly enjoy and feel prepared for."
            </p>
            <div>
              <h4 className="font-bold text-white text-sm">Suman Fatima</h4>
              <span className="text-xs text-slate-500">
                Jr.Data Scientist,Deloitte
              </span>
            </div>
          </div>
          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-xl relative">
            <span className="absolute top-4 right-6 text-6xl text-slate-800 pointer-events-none font-serif">
              “
            </span>
            <p className="text-slate-300 italic text-sm md:text-base leading-relaxed mb-6 relative z-10">
              "I was planning to drop a year to upskill online, but the
              college's new content made all the difference. The structured
              guidance and relevant topics kept me on track. Now I am happy in
              my career."{" "}
            </p>
            <div>
              <h4 className="font-bold text-white text-sm">
                Sakshi Srivastava
              </h4>
              <span className="text-xs text-slate-500">
                Business Analyst,Accenture
              </span>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-xl relative">
            <span className="absolute top-4 right-6 text-6xl text-slate-800 pointer-events-none font-serif">
              “
            </span>
            <p className="text-slate-300 italic text-sm md:text-base leading-relaxed mb-6 relative z-10">
              "I was initially considering changing my career.But when my
              college intoduced the new content and curriculum,I found out how
              much tere is to learn.It completly changed my trajectory".
            </p>
            <div>
              <h4 className="font-bold text-white text-sm">Rahul Jain</h4>
              <span className="text-xs text-slate-500">
                Data Scientist Deloitte
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
