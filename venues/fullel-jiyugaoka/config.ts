import type { Config, ScrapeConfig } from "../../src/types/config.ts";

const config: Config = {
  id: "4ddee63c1fc70c691ef7fda3",
  name: "フレル・ウィズ 自由が丘",
  subvenues: [],
  linker: {
    ignore: ["フレル・ウィズ", "自由が丘", "東急"],
  },
  scraper: [1, 2, 3, 4].map(
    (level): ScrapeConfig => {
      return {
        url: `https://www.fullel.com/jiyugaoka/floorguide/index_floor-${level}f.html`,
        venues: {
          ".shop-box": {
            followLink: { selector: "a", property: "href" },
            name: { selector: ".shop-name" },
            phone: { selector: "xpath/.//p[contains(text(), '電話番号')]/following-sibling::div/a" },
            level,
          },
        },
      };
    },
  ),
};

export default config;
