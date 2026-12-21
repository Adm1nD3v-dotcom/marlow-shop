import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/store-shell";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { stripePayUrl } from "@/lib/stripe-catalog";
import { money } from "@/lib/format";
import { useRelay } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Marlow — patio lanterns and dusk living",
      description: "Evening kit: Halo lantern + 10m Filament solar lights. $62. One pay, two boxes. Free tracked US shipping.",
      path: "/",
    }),
  component: Home,
});

function Home() {
  const products = useRelay((s) => s.products);
  const kit = products.find((p) => p.id === "kit");
  const kitPrice = kit ? money(kit.price) : "$62.00";
  const kitUrl = stripePayUrl({ productId: "kit" });

  return (
    <StoreShell>
      <main>
        <section className="relative mx-auto flex min-h-[88dvh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-24">
          <p className="text-xs tracking-[0.22em] text-bone/80 uppercase">Marlow · open</p>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Light the yard.<br />Keep the night.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-bone/80 sm:text-lg">
            The evening kit for {kitPrice}: Halo lantern + 10m Filament solar lights. One Stripe pay, two US warehouse boxes. Free tracked shipping. 14-day photo-to-reship. Save $5 vs buying apart. Ships the moment the charge clears.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {kitUrl ? (
              <a href={kitUrl} className="inline-flex">
                <Button size="lg">Get the evening kit now · {kitPrice} · Free shipping</Button>
              </a>
            ) : (
              <Link to="/product/$slug" params={{ slug: "evening-kit" }}>
                <Button size="lg">Get the evening kit now · {kitPrice}</Button>
              </Link>
            )}
            <Link to="/product/$slug" params={{ slug: "halo" }}>
              <Button size="lg" variant="ghost">Buy Halo $39</Button>
            </Link>
            <Link to="/product/$slug" params={{ slug: "evening-kit" }}>
              <Button size="lg" variant="ghost">Kit details</Button>
            </Link>
          </div>
        </section>

        {kit ? (
          <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
            <Link to="/product/$slug" params={{ slug: kit.slug }} className="overflow-hidden rounded-xl bg-elevated">
              <img src={kit.image} alt={kit.name} className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
            </Link>
            <div>
              <p className="text-xs tracking-[0.22em] text-sage uppercase">The pair · marlow_kit</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Evening kit · {money(kit.price)}</h2>
              <p className="mt-4 max-w-md text-muted leading-relaxed">{kit.description}</p>
              <p className="mt-4 text-sm text-subtle">Typical apart $67. Not a countdown.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {kitUrl ? (
                  <a href={kitUrl}>
                    <Button>Buy the kit now {money(kit.price)}</Button>
                  </a>
                ) : null}
                <Link to="/product/$slug" params={{ slug: kit.slug }}>
                  <Button variant="ghost">Details</Button>
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-line py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs tracking-[0.22em] text-sage uppercase">The evening kit</p>
                <h2 className="mt-2 font-display text-3xl tracking-tight">All pieces</h2>
              </div>
              <Link to="/shop" className="text-sm text-sage hover:underline">Shop</Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.filter(p => p.status !== "killed" && ["halo", "kit", "filament"].includes(p.id)).map(p => (
                <Link key={p.id} to="/product/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl bg-elevated">
                  <img src={p.image} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-medium">{p.name}</h3>
                    <p className="text-sm text-muted">{p.tagline}</p>
                    <p className="mt-2 tabular-nums">{money(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-elevated py-16">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <p className="text-xs tracking-[0.22em] text-sage uppercase">Open</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Pay, then the warehouse.</h2>
            <p className="mx-auto mt-4 max-w-md text-muted">Card on Stripe. We pack when the charge clears. Tracked in 5–9 days from the US warehouse. Free shipping on every order.</p>
            <div className="mt-8">
              {kitUrl ? (
                <a href={kitUrl}>
                  <Button size="lg">Get the evening kit now · {kitPrice}</Button>
                </a>
              ) : null}
            </div>
          </div>
        </section>
      </main>
    </StoreShell>
  );
}
