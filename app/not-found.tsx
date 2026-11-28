import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
      <h1 className="text-4xl font-semibold">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-muted">The link may be out of date. My projects are all listed on the home page.</p>
      <div className="mt-8">
        <LinkButton href="/#projects">See all projects</LinkButton>
      </div>
    </section>
  );
}
