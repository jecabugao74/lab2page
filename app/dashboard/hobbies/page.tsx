
export default function Page() {
  const games = [
    { name: 'Arena Breakout Infinite', status: 'Actively Playing' },
    { name: 'Wuthering Waves', status: 'Actively Playing' },
    { name: 'Girls Frontline', status: 'Open Daily' },
    { name: 'Honkai StarRail', status: 'Rarerly Open' },
  ];

  return (
    <main className="max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
          Hobbies & Interests
        </h1>
      </header>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/40 p-8 md:p-12 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-blue-500 rounded-full" />
            <h2 className="text-2xl font-bold text-white tracking-tight">Games</h2>
              <h3 className="text-slate-400 text-sm">
              I generally play around First person shooters(FPS) But stuck to Extraction shooters and Gacha games.
              </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {games.map((game) => (
              <div 
                key={game.name}
                className="group flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">
                    Title
                  </span>
                  <span className="text-slate-200 font-semibold group-hover:text-blue-400 transition-colors">
                    {game.name}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-white/5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    {game.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}