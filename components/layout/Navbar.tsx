import Link from 'next/link';
import Image from 'next/image';
import { FOUNDATION_INFO, GALLERY_IMAGES } from '@/lib/constants';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5"
      >
        <Link
          className="flex shrink-0 items-center gap-3 font-semibold text-foundation-primary"
          href="/"
        >
          <Image
            alt=""
            className="size-10 shrink-0 rounded-full object-cover"
            height={40}
            priority
            src="/images/logo.png"
            width={40}
          />
          <span className="max-w-[16rem] text-sm leading-tight sm:max-w-none sm:text-base">
            {FOUNDATION_INFO.name}
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
          <a className="transition hover:text-foundation-primary" href="#about">About</a>
          <a className="transition hover:text-foundation-primary" href="#programs">Programs</a>
          <a className="transition hover:text-foundation-primary" href="#volunteer">Volunteer</a>
          {GALLERY_IMAGES.length > 0 && (
            <a className="transition hover:text-foundation-primary" href="#gallery">Gallery</a>
          )}
          <a className="transition hover:text-foundation-primary" href="#contact">Contact</a>
          <a
            className="rounded-full bg-foundation-accent px-4 py-2 font-semibold text-white transition hover:opacity-90"
            href="#donate"
          >
            Donate
          </a>
        </div>
      </nav>
    </header>
  );
}
