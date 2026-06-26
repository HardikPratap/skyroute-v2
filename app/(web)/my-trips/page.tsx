import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata = { title: "My Trips — Travel Solution", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PagePlaceholder
      title="My Trips"
      description="Your quote and trip details, all in one place — coming soon."
    />
  );
}
