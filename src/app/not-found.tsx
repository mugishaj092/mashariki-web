import { NotFound } from "@/components/site/NotFound";
import { SiteShell } from "@/components/site/SiteShell";

// Addresses that match no page still get the site navigation and footer.
export default function RootNotFound() {
  return (
    <SiteShell>
      <NotFound />
    </SiteShell>
  );
}
