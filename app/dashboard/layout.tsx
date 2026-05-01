import SideNav from "@/app/ui/dashboard/sidenav";
import Image from "next/image";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden bg-slate-950">
      <div className="w-full flex-none md:w-64 bg-slate-950 border-r border-white/10 z-20">
        <SideNav />
      </div>
      <div className="relative grow overflow-y-auto">
        <div className="fixed inset-0 z-0 w-full h-full">
          <Image
            src="/bg1.jpg" 
            alt="background"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 p-6 md:p-12 min-h-screen">
          {children}
        </div>
      </div>
    </div>
  );
}