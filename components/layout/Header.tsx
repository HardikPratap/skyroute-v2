import { TopBar } from "./TopBar";

// Lead-gen header: brand + trust badges + contact controls only. The old
// navigation bar (Home/Offers/Blog/… + "Hablamos Español") was removed — the
// site funnels visitors to the callback card, not a multi-page browse.
export function Header() {
  return (
    <header>
      <TopBar />
    </header>
  );
}
