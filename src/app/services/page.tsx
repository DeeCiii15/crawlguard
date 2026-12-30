import { permanentRedirect } from "next/navigation";

/** The homepage is the waterproofing category. A mixed services index would flatten the hierarchy. */
export default function ServicesIndexPage() {
  permanentRedirect("/");
}
