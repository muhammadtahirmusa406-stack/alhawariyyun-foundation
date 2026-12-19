'use client';

import { useState } from 'react';
import { DONATION_PRESETS, FOUNDATION_BANK_DETAILS, FOUNDATION_CONTACT } from '@/lib/constants';

type DonationCurrency = keyof typeof DONATION_PRESETS;

export default function Donate() {
  const [currency, setCurrency] = useState<DonationCurrency>('NGN');
  const [selectedAmount, setSelectedAmount] = useState<number>(DONATION_PRESETS.NGN[0]);
  const [copyMessage, setCopyMessage] = useState('');
  const hasBankDetails = Boolean(FOUNDATION_BANK_DETAILS.accountNumber);
  const amounts = DONATION_PRESETS[currency];

  async function copyAccountNumber() {
    if (!hasBankDetails) return;

    try {
      await navigator.clipboard.writeText(FOUNDATION_BANK_DETAILS.accountNumber);
      setCopyMessage('Account number copied.');
    } catch {
      setCopyMessage('Could not copy the account number. Please copy it manually.');
    }
  }

  function changeCurrency(nextCurrency: DonationCurrency) {
    setCurrency(nextCurrency);
    setSelectedAmount(DONATION_PRESETS[nextCurrency][0]);
  }

  return (
    <section aria-labelledby="donate-title" className="bg-slate-50 px-6 py-16" id="donate">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foundation-accent">
            Make a difference
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900" id="donate-title">
            Support our work
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Your generosity supports orphan care, Islamic enlightenment, rural village outreach, and
            monthly Daura volunteer training across Dutse and Jigawa State.
          </p>
          <ul className="mt-5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
            <li className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-medium">
              Orphan Care &amp; Welfare
            </li>
            <li className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-medium">
              Sadaqah &amp; General Fund
            </li>
            <li className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-medium">
              Rural Village Outreach
            </li>
            <li className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-medium">
              Ramadan &amp; Daura Programs
            </li>
          </ul>
          {hasBankDetails && (
            <div className="mt-6">
              <div aria-label="Donation currency" className="flex gap-2" role="group">
                {(['NGN', 'USD'] as const).map((option) => (
                  <button
                    aria-pressed={currency === option}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium transition aria-pressed:border-foundation-primary aria-pressed:bg-foundation-primary aria-pressed:text-white"
                    key={option}
                    onClick={() => changeCurrency(option)}
                    type="button"
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div aria-label="Suggested donation amounts" className="mt-4 flex flex-wrap gap-3" role="group">
                {amounts.map((amount) => (
                  <button
                    aria-pressed={selectedAmount === amount}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold transition aria-pressed:border-foundation-accent aria-pressed:text-foundation-accent"
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    type="button"
                  >
                    {currency} {amount.toLocaleString()}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Suggested amount: {currency} {selectedAmount.toLocaleString()}
              </p>
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {hasBankDetails ? (
            <>
              <h3 className="text-xl font-semibold text-slate-900">Bank transfer</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-slate-500">Bank</dt>
                  <dd className="font-medium text-slate-900">{FOUNDATION_BANK_DETAILS.bankName || '—'}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Account name</dt>
                  <dd className="font-medium text-slate-900">{FOUNDATION_BANK_DETAILS.accountName || '—'}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Account number</dt>
                  <dd className="font-mono text-base font-semibold text-slate-900">
                    {FOUNDATION_BANK_DETAILS.accountNumber}
                  </dd>
                </div>
              </dl>
              <button
                className="mt-5 rounded-lg border border-foundation-primary px-4 py-2 text-sm font-semibold text-foundation-primary transition hover:bg-emerald-50"
                onClick={copyAccountNumber}
                type="button"
              >
                Copy account number
              </button>
              <p aria-live="polite" className="mt-2 min-h-5 text-sm text-slate-600">
                {copyMessage}
              </p>
            </>
          ) : (
            <>
              <h3 className="text-xl font-semibold text-slate-900">How to contribute</h3>
              <p className="mt-3 leading-7 text-slate-600">
                To verify official donation details and coordinate your contribution safely, please
                contact the Foundation Secretary directly.
              </p>
              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm">
                <div>
                  <dt className="text-slate-500">Primary contact</dt>
                  <dd className="font-semibold text-slate-900">{FOUNDATION_CONTACT.secretary}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Phone</dt>
                  <dd>
                    <a
                      className="font-semibold text-foundation-primary underline"
                      href={`tel:${FOUNDATION_CONTACT.phoneHref}`}
                    >
                      {FOUNDATION_CONTACT.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                className="mt-6 inline-flex rounded-full bg-foundation-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                href={`tel:${FOUNDATION_CONTACT.phoneHref}`}
              >
                Call to support
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
