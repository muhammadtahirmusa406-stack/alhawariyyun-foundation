import Link from 'next/link';
import Image from 'next/image';
import { FOUNDATION_INFO } from '@/lib/constants';

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4"
      >
        <Link className="flex items-center gap-3 font-semibold text-foundation-primary" href="/">
          <Image alt="" className="size-10 rounded-full object-cover" height={40} src="/images/logo.png" width={40} />
          <span>{FOUNDATION_INFO.name}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a className="hover:text-foundation-primary" href="#about">About</a>
          <a className="hover:text-foundation-primary" href="#programs">Programs</a>
          <a className="hover:text-foundation-primary" href="#contact">Contact</a>
          <a
            className="rounded-full bg-foundation-accent px-4 py-2 font-semibold text-white hover:opacity-90"
            href="#donate"
          >
            Donate
          </a>
        </div>
      </nav>
    </header>
  );
}
