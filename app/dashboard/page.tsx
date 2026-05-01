import Link from 'next/link';
import MyLogo from '../ui/my-logo';

export default function Page() {
  const navItems = [
    { title: 'Daily Life', desc: 'Weekly Schedule', href: '/dashboard/daily_life' },
    { title: 'Hobbies', desc: 'Things that i do', href: '/dashboard/hobbies',},
    { title: 'Interests', desc: 'Artists I Like', href: '/dashboard/interests' },
    { title: 'User Profile', desc: 'About Me', href: '/dashboard/profile', },
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-slate-900/40 p-12 backdrop-blur-2xl shadow-2xl overflow-hidden relative">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="flex justify-center items-center w-full mb-5"> 
          <MyLogo />
        </div>

        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
            Welcome The Dashboard
          </h1>
          <p className="text-slate-400 text-sm">
            Select a category below to view information.
          </p>
        </header>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {navItems.map((item) => (
            <Link 
              key={item.title}
              href={item.href} 
              className="group relative flex flex-col items-start p-6 rounded-2xl border border-white/5 bg-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1"
            >
              <span className="text-2xl mb-3"></span>
              <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}