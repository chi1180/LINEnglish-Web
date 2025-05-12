//---  < Components props types />  ---//

import type { DictApiResponseCase } from "@/lib/data_types";
import type { DOMAttributes, MouseEventHandler } from "react";

export type HeaderProps = {
  sections: {
    name: string;
    path: string;
  }[];
};

export type ButtonProps = {
  fill: boolean;
  type: "button" | "link";
  text: string;
  action?: MouseEventHandler<HTMLButtonElement>;
  disable?: boolean;
  href?: string;
  className?: string;
};

export type VocabListProps = {
  vocabData: DictApiResponseCase[];
};

//---  < Props data />  ---//

export function HeaderSections(page_type: "LP" | "APP") {
  switch (page_type) {
    case "LP":
      return [
        {
          name: "Home",
          path: "/",
        },
        {
          name: "About",
          path: "/about",
        },
        {
          name: "Contacts",
          path: "/contacts",
        },
      ];

    case "APP":
      return [
        {
          name: "Dashboard",
          path: "/web-app",
        },
        {
          name: "Vocablary",
          path: "/web-app/vocablary",
        },
        {
          name: "Setting",
          path: "web-app/setting",
        },
      ];

    default:
      return [];
  }
}
