import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
  UserCircleIcon,
  UserMinusIcon,
  UserPlusIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Profile', href: '/dashboard/profile', icon: UserCircleIcon
  },
  { name: 'DailyLife', href: '/dashboard/daily_life', icon: UserGroupIcon },
  { name: 'Hobbies', href: '/dashboard/hobbies', icon: UserPlusIcon },
  { name: 'Interests', href: '/dashboard/interests', icon: UserMinusIcon },
];

export default function NavLinks() {
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className="group flex h-[48px] grow items-center justify-center gap-3 rounded-2xl border border-white/5 bg-white/5 p-3 text-sm font-medium text-slate-400 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:text-blue-400 md:flex-none md:justify-start md:p-2 md:px-4"
          >
            <LinkIcon className="w-6 transition-colors group-hover:text-blue-400" />
            <p className="hidden md:block font-bold tracking-wide">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}