import Link from "next/link";
import { memo } from "react";
import DiscordIcon from "@/components/icons/discord";
import TwitterIcon from "@/components/icons/twitter";
import RedditIcon from "@/components/icons/reddit";
import BetterLyricsLogo from "@/components/icons/better-lyrics";
import { NoiseOverlay } from "@/components/shared/noise-overlay";
import GithubIcon from "@/components/icons/github";
import TranslateIcon from "@/components/icons/translate";

export const Footer = memo(function Footer() {
  const links = [
    {
      href: "https://better-lyrics.openstatus.dev/",
      label: "Status",
      event: "status-link",
      group: "general",
    },
    {
      href: "https://crowdin.com/project/better-lyrics?utm_source=badge&utm_medium=referral&utm_campaign=badge-add-on",
      label: "Translate",
      event: "crowdin-link",
      target: "_blank",
      group: "social",
      icon: <TranslateIcon />,
    },
    {
      href: "https://discord.gg/UsHE3d5fWF",
      label: "Discord",
      event: "discord-link",
      target: "_blank",
      group: "social",
      icon: <DiscordIcon />,
    },

    {
      href: "https://www.reddit.com/r/betterlyrics/",
      label: "Reddit",
      event: "reddit-link",
      target: "_blank",
      group: "social",
      icon: <RedditIcon />,
    },
    {
      href: "https://www.github.com/better-lyrics",
      label: "GitHub",
      event: "github-link",
      target: "_blank",
      group: "social",
      icon: <GithubIcon />,
    },
    {
      href: "https://twitter.com/betterlyric",
      label: "Twitter",
      event: "twitter-link",
      target: "_blank",
      group: "social",
      icon: <TwitterIcon />,
    },
    {
      href: "/privacy",
      label: "Privacy",
      group: "general",
    },
    {
      href: "/terms",
      label: "Terms",
      group: "general",
    },
    {
      href: "https://composer.betterlyrics.org",
      label: "Composer",
      event: "composer-link",
      target: "_blank",
      group: "general",
    },
    {
      href: "https://boidu.dev",
      label: "Contact",
      group: "general",
    },
  ];

  return (
    <footer
      data-disable-hover
      className="relative flex flex-col md:flex-row items-center justify-between gap-2 py-8 pl-6 pr-6 md:pr-10 mx-2 md:mx-6 mb-2 md:mb-6 overflow-hidden border-[0.75px] md:[0.5px] rounded-xl sm:rounded-3xl squircle border-gray-300 embossed-object bg-gradient-to-b from-white to-gray-100 shrink-0"
    >
      <NoiseOverlay gradientDirection="vertical" className="md:hidden" />
      <NoiseOverlay
        gradientDirection="horizontal"
        className="hidden md:block"
      />

      <BetterLyricsLogo className="absolute inline-block h-10 -translate-x-32 -translate-y-1/2 md:h-16 text-gray-400/80 aspect-square top-14 md:top-1/2 left-1/2 md:translate-x-0 md:left-8" />
      <h4 className="z-10 text-4xl font-black !leading-snug tracking-tight whitespace-pre pl-14 md:pl-24 md:text-5xl engraved">
        Better Lyrics
      </h4>
      <div className="flex flex-col items-center justify-between gap-2 mt-6 md:items-end md:mt-0">
        <div className="flex flex-col items-center gap-2 md:items-end">
          <nav className="z-10 flex flex-wrap justify-center gap-3 md:ml-auto md:gap-6">
            {links
              .filter((item) => item.group === "general")
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-gray-500 transition-colors sm:-ml-2 first:ml-0 first: hover:text-gray-600 hover:underline underline-offset-4"
                  prefetch={false}
                  target={link.target}
                  data-umami-event={link.event}
                >
                  {link.label}
                </Link>
              ))}
          </nav>
          <nav className="z-10 flex gap-4 md:ml-auto md:gap-4">
            {links
              .filter((item) => item.group === "social")
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-gray-400 transition-colors hover:underline underline-offset-4 hover:text-gray-500"
                  prefetch={false}
                  target={link.target}
                  data-umami-event={link.event}
                >
                  {link.icon}
                </Link>
              ))}
          </nav>
        </div>
        <p className="z-10 mt-6 text-xs text-gray-500 md:mt-0">
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/" className="hover:underline underline-offset-4">
            Better Lyrics
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
});
