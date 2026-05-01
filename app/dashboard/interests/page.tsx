import Image from "next/image";
export default function Page() {
const musicInterests = [
  {
    artist: "Hoshimachi Suisei",
    albums: [
      { name: "Still Still Stellar", cover: "/covers/StillStillStellar.jpg" },
      { name: "Spectre", cover: "/covers/Spectre.jpg" },
      { name: "Shin Sei Moku Roku", cover: "/covers/ShinseiMokuroku.jpg" },
    ],
  },
  {
    artist: "Midnight Grand Orchestra",
    albums: [
      { name: "Midnight Overture", cover: "/covers/Overture.jpg" },
      { name: "Starpeggio", cover: "/covers/Starpeggio.jpg" },
    ],
  },
];


  return (
    <main className="max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
          Interests
        </h1>
      </header>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/40 p-8 md:p-12 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-8 w-1 bg-blue-500 rounded-full" />
            <h2 className="text-2xl font-bold text-white tracking-tight">Music</h2>
              <h3 className="text-slate-400 text-sm">
              My General Interest is in J-pop Music, centered around these Artisits.
              </h3>
          </div>

          <div className="space-y-16">
            {musicInterests.map((item) => (
              <section key={item.artist}>
                <div className="mb-6">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em] block mb-1">
                    Artist
                  </span>
                  <h3 className="text-2xl font-bold text-slate-100 italic">
                    {item.artist}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {item.albums.map((album) => (
                    <div 
                      key={album.name} 
                      className="group flex flex-col gap-4 p-4 rounded-2xl border border-white/5 bg-white/5 transition-all duration-300 hover:bg-white/10"
                    >
                      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-slate-800/50 flex items-center justify-center">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold group-hover:text-blue-400 transition-colors">
                          <Image
                          src={album.cover}
                          alt={album.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </span>
                        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.4)]" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-0.5">
                          Album
                        </span>
                        <p className="text-slate-200 font-semibold text-sm group-hover:text-blue-400 transition-colors">
                          {album.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}