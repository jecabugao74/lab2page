import Image from 'next/image';
import { lusitana } from '@/app/ui/fonts';

interface BrandLogoProps {
  text?: string;
  iconSize?: number;
  fontSize?: string; // e.g., 'text-[44px]'
  rotation?: string; // e.g., 'rotate-[15deg]'
}

export default function MyLogo({ 
  text = "", 
  iconSize = 48, 
  fontSize = "text-[44px]",
  rotation = "rotate-[15deg]"
}: BrandLogoProps) {
  return (
    <div className={`${lusitana.className} flex flex-row items-center leading-none text-white`}>
      {/* The Icon */}
      <Image
        src="/myIcon.png" // Change this to your actual icon file name in /public
        alt="Logo Icon"
        width={iconSize}
        height={iconSize}
        className={`object-contain ${rotation}`}
      />

      {/* The Text */}
      <p className={`${fontSize} ml-2`}>Suisei</p>
    </div>
  );
}