'use client';

import { useState } from 'react';
import { DONATION_PRESETS, FOUNDATION_BANK_DETAILS } from '@/lib/constants';

type DonationCurrency = keyof typeof DONATION_PRESETS;

export default function Donate() {
  const [currency, setCurrency] = useState<DonationCurrency>('NGN');
  const [selectedAmount, setSelectedAmount] = useState<number>(DONATION_PRESETS.NGN[0]);
  const [copyMessage, setCopyMessage] = useState('');
  const amounts = DONATION_PRESETS[currency];

  async function copyAccountNumber() {
    if (!FOUNDATION_BANK_DETAILS.accountNumber) {
      setCopyMessage('Bank transfer details have not been added yet.');
      return;
    }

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
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foundation-accent">Make a difference</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900" id="donate-title">Support our work</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Choose a suggested amount. Online payment processing will be connected here in a future step.
          </p>
          <div aria-label="Donation currency" className="mt-6 flex gap-2" role="group">
            {(['NGN', 'USD'] as const).map((option) => (
              <button
                aria-pressed={currency === option}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm aria-pressed:border-foundation-primary aria-pressed:bg-foundation-primary aria-pressed:text-white"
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
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold aria-pressed:border-foundation-accent aria-pressed:text-foundation-accent"
                key={amount}
                onClick={() => setSelectedAmount(amount)}
                type="button"
              >
                {currency} {amount.toLocaleString()}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">Selected: {currency} {selectedAmount.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-semibold text-slate-900">Bank transfer</h3>
          {FOUNDATION_BANK_DETAILS.accountNumber ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-slate-500">Bank</dt><dd>{FOUNDATION_BANK_DETAILS.bankName || '—'}</dd></div>
              <div><dt className="text-slate-500">Account name</dt><dd>{FOUNDATION_BANK_DETAILS.accountName || '—'}</dd></div>
              <div><dt className="text-slate-500">Account number</dt><dd>{FOUNDATION_BANK_DETAILS.accountNumber}</dd></div>
            </dl>
          ) : (
            <p className="mt-3 text-sm text-slate-600">Bank transfer details will be added here.</p>
          )}
          <button
            className="mt-5 rounded-lg border border-foundation-primary px-4 py-2 text-sm font-semibold text-foundation-primary disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!FOUNDATION_BANK_DETAILS.accountNumber}
            onClick={copyAccountNumber}
            type="button"
          >
            Copy account number
          </button>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm text-slate-600">{copyMessage}</p>
        </div>
      </div>
    </section>
  );
}
