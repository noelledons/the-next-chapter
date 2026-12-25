import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Header } from "@/components/header";
import { PathIllustration } from "@/components/path-illustration";
import { AREAS } from "@/lib/areas";

const HOW_IT_WORKS = [
  {
    heading: "Rate your life",
    text: "Score five areas on a simple scale.",
  },
  {
    heading: "Choose two areas",
    text: "Say how you want to change or grow in each one.",
  },
  {
    heading: "Unlock a step a day",
    text: "Finish today and the next step opens. After 30 days you have your foundations.",
  },
];

export default function HomePage() {
  return (
    <>
      <div className="bg-pink">
        <Header>
          <Link
            href="/account"
            className="inline-flex min-h-11 items-center text-[16px] font-semibold text-burgundy-dark underline underline-offset-4 hover:decoration-2"
          >
            Log in
          </Link>
        </Header>
      </div>

      <main>
        <div className="relative bg-pink">
          <div className="page-gutter pt-5 pb-7 lg:flex lg:h-[520px] lg:items-center lg:pt-8 lg:pb-0">
            <div className="flex flex-col items-start gap-5 lg:w-1/2 lg:pr-10">
              <h1 className="font-display text-page-heading text-balance text-burgundy-dark">
                Know what you need to do next
              </h1>
              <p className="max-w-[60ch]">
                Rate how life is going, choose two areas to grow in, and lay the
                foundations one day at a time for 30 days.
              </p>
              <ButtonLink href="/rate">Rate my life</ButtonLink>
            </div>
          </div>

          {/*
          From 1560px wide the drawing is scaled up and its top is cropped.
          Letting it overflow there stops the sun being cut off in a flat line.
        */}
          <PathIllustration className="block h-[330px] w-full lg:absolute lg:right-0 lg:bottom-0 lg:h-[520px] lg:w-1/2 min-[1560px]:overflow-visible" />
        </div>

        <section className="page-gutter py-11">
          <h2 className="font-display text-section-heading">
            Five areas of your life
          </h2>
          <ul className="mt-5 grid lg:grid-cols-5 lg:gap-x-6">
            {AREAS.map((area) => (
              <li key={area.id} className="border-t-[1.5px] border-pink py-4">
                <h3 className="text-[18px] leading-[1.3] font-bold">
                  {area.name}
                </h3>
                <p className="text-[15px] leading-[1.3] text-ink-quiet">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="page-gutter grid gap-7 bg-burgundy py-11 lg:grid-cols-3 lg:gap-8">
          {HOW_IT_WORKS.map((item) => (
            <section key={item.heading}>
              <h2 className="font-display text-section-heading text-white">
                {item.heading}
              </h2>
              <p className="mt-2 max-w-[60ch] text-on-burgundy">{item.text}</p>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
