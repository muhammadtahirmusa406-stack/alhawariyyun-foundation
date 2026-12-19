import { FOUNDATION_CONTACT, FOUNDATION_INFO, GALLERY_IMAGES } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <p className="font-semibold text-slate-900">{FOUNDATION_INFO.name}</p>
          <p className="mt-1 leading-6">{FOUNDATION_INFO.tagline}</p>
          <p className="mt-2">{FOUNDATION_CONTACT.address}</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-foundation-primary" href="#about">About</a>
          <a className="hover:text-foundation-primary" href="#programs">Programs</a>
          <a className="hover:text-foundation-primary" href="#donate">Donate</a>
          <a className="hover:text-foundation-primary" href="#volunteer">Volunteer</a>
          {GALLERY_IMAGES.length > 0 && (
            <a className="hover:text-foundation-primary" href="#gallery">Gallery</a>
          )}
          <a className="hover:text-foundation-primary" href="#contact">Contact</a>
        </nav>
        <div className="md:text-right">
          <a
            className="font-medium text-slate-800 hover:text-foundation-primary"
            href={`tel:${FOUNDATION_CONTACT.phoneHref}`}
          >
            {FOUNDATION_CONTACT.phone}
          </a>
          {FOUNDATION_CONTACT.email && (
            <p className="mt-1">
              <a
                className="hover:text-foundation-primary"
                href={`mailto:${FOUNDATION_CONTACT.email}`}
              >
                {FOUNDATION_CONTACT.email}
              </a>
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            © {new Date().getFullYear()} {FOUNDATION_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
