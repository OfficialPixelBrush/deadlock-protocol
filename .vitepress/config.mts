import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";

export default defineConfig(
  withSidebar(
    {
      base: "/deadlock-protocol",
      title: "Deadlock Protocol",
      description:
        "A resource documenting the Deadlock Networking Protocol",

      head: [
        ["meta", { property: "og:type", content: "website" }],
      ],

      // MPA builds without javascript, but has to do full-page reload when you navigate between pages
      mpa: false,
      cleanUrls: true,

      themeConfig: {
        lang: "en",
        search: {
          provider: "local",
        },
        nav: [
          {
            text: "Contributing",
            link: "/CONTRIBUTING",
          },
          {
            text: "Credits",
            link: "/credits",
          }
        ],
        socialLinks: [
          {
            icon: "github",
            link: "https://github.com/OfficialPixelBrush/deadlock-protocol",
          }
        ],
        editLink: {
          pattern: "https://github.com/OfficialPixelBrush/deadlock-protocol/edit/main/:path",
        },
      },
      markdown: {
        math: true,
        image: {
          lazyLoading: true,
        },
      },
    },
    {
      documentRootPath: "/",
      useTitleFromFileHeading: true,
      useFolderTitleFromIndexFile: true,
      useTitleFromFrontmatter: true,
      sortMenusByFrontmatterOrder: true,
      rootGroupText: "Deadlock Protocol",
      useFolderLinkFromIndexFile: true,
      excludeByGlobPattern: [
        "CONTRIBUTING.md",
        "LICENSE.md",
        "credits.md",
      ],
      excludeFilesByFrontmatterFieldName: "exclude",
      collapsed: true,
      collapseDepth: 2,
    },
  ),
);
