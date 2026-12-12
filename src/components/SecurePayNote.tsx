import Link from "next/link";

/** Shown under the pay buttons so buyers know where their card goes before they click. */
export function SecurePayNote({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-start gap-2.5 rounded-sm border border-line bg-white p-3 text-sm text-muted ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 fill-current">
        <path d="M10 1a4.5 4.5 0 0 0-4.5 4.5V8H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm2.5 7h-5V5.5a2.5 2.5 0 0 1 5 0V8Z" />
      </svg>
      <p>
        <span className="font-semibold text-ink">Secure checkout by Stripe.</span> You&apos;ll pay on Stripe&apos;s own
        page (card, Apple Pay, Google Pay or Cash App Pay). Your card details go straight to Stripe; we never see or
        store them.{" "}
        <Link href="/help#privacy" className="text-burgundy underline">More about payment safety</Link>
      </p>
    </div>
  );
}
