import AcmeLogo from '@/app/ui/acme-logo';
import MyLogo from './ui/my-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg1.jpg" 
          alt="background"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" />
      </div>
      <div className="absolute top-0 left-0 p-6 md:p-10 z-20">
        <div className="w-48 text-white md:w-64">
          <MyLogo/>
        </div>
      </div>
      <div className="flex grow items-center justify-center p-6 z-10">
        <div className="relative flex max-w-2xl flex-col items-center gap-8 rounded-[2.5rem] border border-white/10 bg-slate-900/40 p-8 text-center shadow-2xl backdrop-blur-2xl md:p-16 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xl text-white md:text-3xl md:leading-normal">
              <strong>Welcome to My About Page. </strong>
            </p>
            <p className="text-xl text-white md:text-3xl md:leading-normal">
              brought to you by Vercel.
            </p>  
          </div>

          <Link
            href="/dashboard"
            className="group relative flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 md:text-base"
          >
            <span>Log in</span> 
            <ArrowRightIcon className="w-5 transition-transform group-hover:translate-x-1 md:w-6" />
          </Link>
          
        </div>
      </div>

    </main>
  );
}