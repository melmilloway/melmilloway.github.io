import Link from "next/link";
import type { Metadata } from "next";

const POSTER = "/videos/guild-master-award-poster.jpg";

export const metadata: Metadata = {
  title: "Guild Master 2026 | Mel Milloway",
  description:
    "The Learning Guild named Mel Milloway a Guild Master at DevLearn 2026. The full award presentation.",
  openGraph: {
    title: "Guild Master 2026 — Mel Milloway",
    description:
      "The Learning Guild named Mel Milloway a Guild Master at DevLearn 2026.",
    url: "https://melmilloway.github.io/guild-master",
    siteName: "Mel Milloway",
    locale: "en_US",
    type: "video.other",
    images: [
      {
        url: `https://melmilloway.github.io${POSTER}`,
        width: 1280,
        height: 720,
        alt: "Mel Milloway on stage at DevLearn 2026 as the Guild Master 2026 award is presented",
      },
    ],
  },
};

export default function GuildMasterPage() {
  return (
    <main className="min-h-screen bg-cream pt-28 pb-24">
      <div className="max-w-[920px] mx-auto px-6">
        <Link
          href="/#speaking"
          className="group inline-flex items-center gap-2 font-sans text-[14px] font-medium text-muted hover:text-purple transition-colors mb-10"
          style={{ animation: "fadeIn 0.4s cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">
            {"←︎"}
          </span>
          Speaking &amp; Writing
        </Link>

        <p
          className="font-sans text-[13px] font-semibold tracking-[0.14em] uppercase text-purple mb-3"
          style={{ animation: "fadeIn 0.5s cubic-bezier(0.22,1,0.36,1) 0.1s both" }}
        >
          The Learning Guild &middot; DevLearn 2026
        </p>
        <h1
          className="font-serif text-ink text-[40px] md:text-[52px] leading-tight tracking-[-0.02em] mb-4"
          style={{ animation: "fadeIn 0.5s cubic-bezier(0.22,1,0.36,1) 0.18s both" }}
        >
          Guild Master 2026
        </h1>
        <p
          className="font-sans text-ink/80 text-[17px] leading-relaxed max-w-[62ch] mb-10"
          style={{ animation: "fadeIn 0.5s cubic-bezier(0.22,1,0.36,1) 0.26s both" }}
        >
          The Learning Guild named me a Guild Master at DevLearn 2026 in Las
          Vegas. The award goes to members who have contributed to the community
          consistently, in both the amount and the quality of what they share.
        </p>

        <video
          className="w-full h-auto block bg-ink rounded-md shadow-[0_8px_30px_rgba(26,24,20,0.14)]"
          style={{
            aspectRatio: "1280 / 720",
            animation: "fadeIn 0.5s cubic-bezier(0.22,1,0.36,1) 0.34s both",
          }}
          width={1280}
          height={720}
          poster={POSTER}
          controls
          preload="metadata"
          playsInline
        >
          <source src="/videos/guild-master-award.mp4" type="video/mp4" />
          <track
            kind="captions"
            srcLang="en"
            label="English"
            src="/videos/guild-master-award.vtt"
            default
          />
          Your browser cannot play this video.{" "}
          <a href="/videos/guild-master-award.mp4" download>
            Download it instead.
          </a>
        </video>

        <p className="font-sans text-muted text-[13px] mt-3">
          3 minutes, captioned. Presented on stage at DevLearn 2026.
        </p>

        <p className="font-sans text-muted text-[15px] mt-10 pt-8 border-t border-ink/10">
          <Link
            href="/"
            className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors"
          >
            See the rest of my work
          </Link>
        </p>
      </div>
    </main>
  );
}
