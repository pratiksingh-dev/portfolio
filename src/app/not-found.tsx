import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">The link may be old, or the page has moved.</p>
      <div className="mt-8">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
      </div>
    </main>
  );
}
