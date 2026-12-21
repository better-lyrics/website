import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import { Footer } from "@/components/landing/footer";
import { loadDocument } from "@/utils/legal";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: ["/privacy", "/terms"],
  fallback: false,
});

export const getStaticProps = (async ({ params }) => {
  const page = params?.document;
  if (page !== "privacy" && page !== "terms") return { notFound: true };
  return { props: await loadDocument(page) };
}) satisfies GetStaticProps;

export default function LegalPage({
  page,
  title,
  sections,
  html,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const contents = (
    <nav aria-label="On this page" className="flex flex-col gap-3 text-sm text-gray-600">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className="hover:text-black hover:underline underline-offset-4">
          {label}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <Head>
        <title>{title}</title>
        <link rel="canonical" href={`https://betterlyrics.org/${page}`} />
        <link rel="icon" href="/icons/favicon.ico" />
      </Head>
      <header className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <img alt="" className="size-6" src="/icons/logo.svg" />
            Better Lyrics
          </Link>
          <nav aria-label="Legal" className="flex gap-5 text-sm font-medium">
            {(["privacy", "terms"] as const).map((route) => (
              <Link
                key={route}
                href={`/${route}`}
                aria-current={page === route ? "page" : undefined}
                className="text-gray-600 hover:underline underline-offset-4 aria-[current]:font-bold aria-[current]:text-black"
              >
                {route === "privacy" ? "Privacy" : "Terms"}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-20 lg:py-20">
        <details className="mb-8 border-b border-gray-200 pb-4 lg:hidden">
          <summary className="cursor-pointer font-bold">On this page</summary>
          <div className="mt-4">{contents}</div>
        </details>
        <article className="legal-document" dangerouslySetInnerHTML={{ __html: html }} />
        <aside className="sticky top-10 hidden max-h-[calc(100vh-5rem)] self-start overflow-y-auto border-l border-gray-200 pl-6 lg:block">
          <p className="mb-4 font-bold">On this page</p>
          {contents}
        </aside>
      </main>
      <Footer />
    </>
  );
}
