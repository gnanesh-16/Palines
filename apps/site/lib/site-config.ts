const siteConfig = {
  appScreenshot: "/palines_preview_light.png",
  creator: "@palines",
  demoUrl: "https://www.demo.palines.dev",
  description:
    "Palines is a personal agent with its own computer that chases invoices, preps your calls, cancels trials, and asks before it acts.",
  desktopUrl: "https://github.com/palines/palines/releases/latest",
  docsUrl: "https://palines.dev/docs",
  githubUrl: "https://github.com/palines/palines",
  keywords: [
    "Palines",
    "personal AI agent",
    "WhatsApp AI agent",
    "Telegram AI agent",
    "human-in-the-loop agent",
    "Next.js AI agent",
    "AI chat workspace",
  ],
  name: "Palines",
  ogImage: "/opengraph-image.jpg",
  shortName: "Palines",
  title: "Palines",
  url: "https://palines.dev",
} as const;

const docsNavigationHref = "/docs";

const siteLinks = {
  demo: siteConfig.demoUrl,
  desktop: siteConfig.desktopUrl,
  docs: siteConfig.docsUrl,
  docsDesktop: `${siteConfig.docsUrl}/platforms/desktop`,
  docsDesktopLinux: `${siteConfig.docsUrl}/platforms/desktop#linux`,
  docsDesktopMac: `${siteConfig.docsUrl}/platforms/desktop#macos`,
  docsDesktopWindows: `${siteConfig.docsUrl}/platforms/desktop#windows`,
  docsGettingStarted: `${siteConfig.docsUrl}/quickstart`,
  docsSitemap: `${siteConfig.docsUrl}/sitemap.xml`,
  github: siteConfig.githubUrl,
  home: siteConfig.url,
  sitemap: `${siteConfig.url}/sitemap.xml`,
  threads: `${siteConfig.url}/threads`,
} as const;

const siteLastModified = new Date("2025-03-28T16:14:00.000Z");
export { docsNavigationHref, siteConfig, siteLastModified, siteLinks };
