import Image from 'next/image';

export default function Page() {
  return (
    <main className="max-w-4xl mx-auto">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
          User Profile
        </h1>
        <p className="text-slate-400 text-sm">
          About Me
        </p>
      </header>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/40 p-8 md:p-12 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="group relative">
            <div className="h-40 w-40 rounded-full border-2 border-white/10 bg-slate-800/50 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-blue-500/50 shadow-inner">
              <Image
                src="/Profile.jpg"
                alt="John Steven E. Cabugao"
                width={160}
                height={160}
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority/>
            </div>
          </div>
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <label className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] block mb-1">
                Full Name
              </label>
              <h2 className="text-3xl font-bold text-white">John Steven E. Cabugao</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block mb-1">
                  Association
                </label>
                <p className="text-lg text-slate-200">University of the Philippines Manila</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block mb-1">
                  Year & Program
                </label>
                <p className="text-lg text-slate-200">2nd Year BS Computer Science</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block mb-1">
                  Language Skills
                </label>
                <p className="text-lg text-slate-200">C, C++, Python, Java</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}