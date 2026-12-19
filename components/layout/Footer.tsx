import { FOUNDATION_INFO } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>{FOUNDATION_INFO.name}</p>
        <p>© {new Date().getFullYear()} {FOUNDATION_INFO.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
