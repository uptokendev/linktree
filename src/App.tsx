import type { ReactElement } from "react";

type LinkIcon = "website" | "docs" | "x" | "telegram" | "discord" | "reddit";

type LinkItem = {
  icon: LinkIcon;
  label: string;
  address: string;
  description: string;
  href: string;
};

const siteLinks: LinkItem[] = [
  { icon: "website", label: "Website", address: "memewar.zone", description: "What MemeWarzone is", href: "https://memewar.zone" },
  { icon: "docs", label: "Docs", address: "docs.memewar.zone", description: "Guides, fees and legal", href: "https://docs.memewar.zone" },
];

const communityLinks: LinkItem[] = [
  { icon: "x", label: "X", address: "@memewarzone", description: "News, launches and battles", href: "https://x.com/memewarzone" },
  { icon: "telegram", label: "Telegram", address: "@memewarzonehq", description: "The community group chat", href: "https://t.me/memewarzonehq" },
  { icon: "discord", label: "Discord", address: "discord.gg/hhfgQNzt5Z", description: "Server and support", href: "https://discord.gg/hhfgQNzt5Z" },
  { icon: "reddit", label: "Reddit", address: "r/MemeWarZone", description: "Posts and discussion", href: "https://www.reddit.com/r/MemeWarZone/" },
];

const icons: Record<LinkIcon, ReactElement> = {
  website: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>
  ),
  docs: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6.5C10 5 7.2 4.5 3.5 4.7v13.6c3.7-.2 6.500.3 8.500 1.900 2-1.600 4.800-2.100 8.500-1.900V4.700C16.800 4.500 14 5 12 6.500zM12 6.500v13.700"/></svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>
  ),
  reddit: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z"/></svg>
  ),
};

function Arrow() {
  return (
    <svg className="go" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function LinkList({ items }: { items: LinkItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            <i>{icons[item.icon]}</i>
            <span>
              <b>{item.label}</b>
              <small>{item.description}</small>
            </span>
            <em>{item.address}</em>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <main>
        <div className="scene" />
        <div className="stage">
          <a className="logo" href="https://memewar.zone" target="_blank" rel="noopener noreferrer">
            <img src="/assets/wordmark.webp" width="640" height="120" alt="MemeWarzone" />
          </a>
          <img className="man" src="/assets/recruiter.webp" width="446" height="606" alt="MemeWarzone recruiter pointing the way" />
        </div>
        <section className="links" aria-labelledby="links-title">
          <h1 id="links-title">Official links</h1>
          <p className="lead">The MemeWarzone app, docs and community channels. Check the address before you connect a wallet.</p>
          <a className="app" href="https://app.memewar.zone" target="_blank" rel="noopener noreferrer">
            <span>
              <b>Open the app</b>
              <small>Launch, trade and battle at app.memewar.zone</small>
            </span>
            <Arrow />
          </a>
          <h2>Website and docs</h2>
          <LinkList items={siteLinks} />
          <h2>Community</h2>
          <LinkList items={communityLinks} />
        </section>
      </main>
      <footer>
        <span>Solana, BNB Chain and Robinhood Chain</span>
        <b>comms.memewar.zone</b>
      </footer>
    </>
  );
}
