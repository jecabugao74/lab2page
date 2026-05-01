import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import MyLogo from '../my-logo';
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-4 bg-slate-950">
      {/* Logo Section - Glass Card Style */}
      <Link
        className="group relative mb-4 flex h-20 items-end justify-start overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-4 backdrop-blur-2xl transition-all hover:border-white/20 md:h-40"
        href="/"
      >
        {/* Subtle Internal Glow */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />
        
        <div className="w-32 text-white md:w-40 z-10">
          <MyLogo />
        </div>
      </Link>

      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        {/* Navigation Links */}
        <NavLinks />

        {/* Spacer / Decorative Element */}
        <div className="hidden h-auto w-full grow rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm md:block"></div>

        {/* Sign Out Button - Glass Style */}
        <Link
          href="/"
          className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-2xl border border-white/5 bg-white/5 p-3 text-sm font-medium text-slate-400 transition-all duration-300 hover:bg-white/10 hover:text-blue-400 md:flex-none md:justify-start md:p-2 md:px-6"
        >
          <PowerIcon className="w-6" />
          <div className="hidden md:block font-bold tracking-wide">Sign Out</div>
        </Link>
      </div>
    </div>
  );
}