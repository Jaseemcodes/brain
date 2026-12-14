import Image from "next/image";
import Link from "next/link";

/** The client's original logo (black backdrop converted to transparency, artwork unchanged). */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Brain On Rent home"
      className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-xl px-3 py-1.5 ${className}`}
    >
      <Image src="/brand/logo-wide-alpha.png" alt="Brain On Rent" width={1145} height={271} priority className="h-9 w-auto sm:h-11" />
    </Link>
  );
}
