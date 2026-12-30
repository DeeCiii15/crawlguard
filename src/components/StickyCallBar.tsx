import Link from "next/link";
import { SITE } from "@/lib/site";

/** Mobile-only bottom bar: one-tap call + inspection request. */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1.45fr_1fr] gap-2 border-t border-brand-100 bg-white p-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden">
      <a
        href={`tel:${SITE.phone.tel}`}
        className="whitespace-nowrap rounded-lg bg-brand-900 px-2 py-3 text-center text-[13px] font-semibold text-white min-[390px]:text-sm"
      >
        Call {SITE.phone.display}
      </a>
      <Link
        href="/schedule-inspection"
        className="whitespace-nowrap rounded-lg bg-signal px-2 py-3 text-center text-[13px] font-semibold text-white min-[390px]:text-sm"
      >
        Schedule Inspection
      </Link>
    </div>
  );
}
