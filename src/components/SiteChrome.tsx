import Image from "next/image";
import Link from "next/link";
import logo from "../../public/logo.png";
import { isDemo } from "@/lib/demo";

/** Header + footer wrapped around every public page. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      {isDemo() && (
        <p className="bg-sky px-4 py-1.5 text-center text-sm font-semibold text-ink" role="note">
          Preview with sample data, no real payments.{" "}
          <span className="whitespace-nowrap">
            Try:{" "}
            <Link href="/events/winter-concert-demo" className="underline">buy tickets</Link> ·{" "}
            <Link href="/donate" className="underline">donate</Link> ·{" "}
            <Link href="/demo/door" className="underline">door scanner</Link>
          </span>
        </p>
      )}
      <header className="border-b border-edge bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-3" aria-label="Diatonics home">
            <Image src={logo} alt="" width={48} height={48} priority className="h-10 w-10 sm:h-12 sm:w-12" />
            <span className="font-display text-lg font-bold sm:text-xl">Diatonics</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/help" className="px-3 py-2 text-sm font-semibold text-ink hover:text-burgundy hover:underline underline-offset-4">
              Help
            </Link>
            <DonateButton small />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

      <footer className="border-t border-edge bg-white">
        {/* Plain text links, like a normal shop footer (not button boxes). */}
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm text-muted sm:grid-cols-3">
          <div>
            <p className="font-semibold text-ink">Diatonics A Cappella</p>
            <p className="mt-1">An independent a cappella group in New York City.</p>
          </div>
          <nav aria-label="Help links" className="flex flex-col gap-1.5">
            <p className="font-semibold text-ink">Tickets</p>
            <Link href="/lost-ticket" className={footLink}>Lost your ticket?</Link>
            <Link href="/help" className={footLink}>Help and FAQ</Link>
            <Link href="/help#privacy" className={footLink}>Payment and privacy</Link>
            <Link href="/donate" className={footLink}>Donate</Link>
          </nav>
          <div className="flex flex-col gap-1.5">
            <p className="font-semibold text-ink">Contact</p>
            <a href="mailto:diatonics.nyu@gmail.com" className={footLink}>diatonics.nyu@gmail.com</a>
            <a href="https://www.instagram.com/nyu.diatonics/" target="_blank" rel="noopener noreferrer" className={footLink}>
              Instagram @nyu.diatonics
            </a>
          </div>
        </div>
        <p className="border-t border-line px-4 py-3 text-center text-xs text-muted">
          Payments are processed securely by Stripe. All sales final.
        </p>
      </footer>
    </>
  );
}

const footLink = "w-fit hover:text-burgundy hover:underline underline-offset-4";

/** Always-visible Donate button (spec D9). Burgundy fill with white text. */
export function DonateButton({ small = false }: { small?: boolean }) {
  return (
    <Link
      href="/donate"
      className={`inline-block rounded-sm bg-burgundy font-bold text-white shadow-sm transition hover:-translate-y-px hover:bg-burgundy-bright hover:shadow-md ${
        small ? "px-4 py-2 text-sm" : "px-6 py-3 text-base"
      }`}
    >
      Donate
    </Link>
  );
}
