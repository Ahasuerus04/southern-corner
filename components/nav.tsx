"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AudioLines, Sun, Moon } from "lucide-react";
export function Logo() {
  return (
    <Link className="logo" href="/">
      <span>
        <AudioLines size={23} strokeWidth={2.8} />
      </span>
      <h1 id="headx" >eNaFe Sounds</h1>
    </Link>
  );
}
function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TwitterIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
    </svg>
  );
}
function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C8.741 0 8.332.013 7.053.072 5.775.13 4.905.334 4.14.63c-.789.307-1.459.717-2.126 1.384S.935 3.35.63 4.14C.334 4.905.13 5.775.072 7.053.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.947.058 1.278.262 2.148.558 2.913.307.789.717 1.459 1.384 2.126s1.336 1.079 2.126 1.384c.765.296 1.635.5 2.913.558C8.332 23.987 8.741 24 12 24s3.668-.013 4.947-.072c1.278-.058 2.148-.262 2.913-.558.789-.307 1.459-.717 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.5-1.635.558-2.913.059-1.279.072-1.688.072-4.947s-.013-3.668-.072-4.947c-.058-1.278-.262-2.148-.558-2.913-.307-.789-.717-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.635-.5-2.913-.558C15.668.013 15.259 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
  );
}
type SocialIconProps = { size?: number };
export function Socials() {
  const links: { label: string; href: string; Icon: React.ComponentType<SocialIconProps> }[] = [
    { label: "Facebook", href: "https://www.facebook.com/mihagcreations", Icon: FacebookIcon },
    { label: "Twitter", href: "https://twitter.com/mihagcreations", Icon: TwitterIcon },
    { label: "YouTube", href: "https://www.youtube.com/@mihagcreations", Icon: YouTubeIcon },
    { label: "Instagram", href: "https://www.instagram.com/mihagcreations", Icon: InstagramIcon },
  ];
  return (
    <div className="socials">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`eNaFe Sounds on ${label}`}>
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
export function Nav() {
  const path = usePathname(),
    [light, S] = useState(false);
  return (
    <header>
      <div className="navwrap">
        <Logo />
        <nav aria-label="Main navigation">
          {[
            ["/", "Home"],
            ["/music", "Music"],
            ["/poems", "Poems"],
            ["/top-10", "Top 10"],
            ["/about", "About"],
            ["/event", "Events"],
          ].map(([url, title]) => (
            <Link
              key={url}
              aria-current={
                (url === "/" ? path === url : path.startsWith(url))
                  ? "page"
                  : undefined
              }
              href={url}
            >
              {title}
            </Link>
          ))}
        </nav>
        <span className="open-tag">
          <i /> MIHAG CREATIONS
        </span>
        <button
          className="theme-switch"
          aria-label={`Switch to ${light ? "dark" : "light"} theme`}
          onClick={() => {
            document.documentElement.classList.toggle("light", !light);
            S(!light);
          }}
        >
          {light ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
