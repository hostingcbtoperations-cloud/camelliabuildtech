import Button from "@/components/ui/Button";
import { BODY, H2, SECTION, WRAP } from "./_components/ui";

// Shown inside the locations layout, so the Header and Footer stay on the page.
export default function LocationNotFound() {
  return (
    <main className={SECTION}>
      <div className={`${WRAP} flex min-h-[50vh] flex-col items-center justify-center pt-[var(--cb-header)] text-center`}>
        <h1 className={H2}>Location Not Found</h1>
        <p className={`${BODY} mt-5 mb-8`}>This location is not available. Please choose one from our locations page.</p>
        <Button href="/locations" variant="brand">View All Locations</Button>
      </div>
    </main>
  );
}
