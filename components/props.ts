//---  < Components props types />  ---//

import type { DictApiResponseCase } from "@/lib/data_types";
import type { MouseEventHandler, PropsWithChildren } from "react";
import type { LineUserInfo } from "@/lib/data_types";
import path from "node:path/posix";

export type HeaderProps = {
  sections: {
    name: string;
    path: string;
  }[];
};

export type ButtonProps = {
  fill?: boolean;
  type: "button" | "link";
  text: string;
  title?: string;
  action?: MouseEventHandler<HTMLButtonElement>;
  disable?: boolean;
  href?: string;
  className?: string;
  target?: string;
};

export type VocabListProps = {
  data: DictApiResponseCase[];
};

export type AccountProfProps = {
  user_info: LineUserInfo;
  access_token: string;
};

export type ItemContainerProps = PropsWithChildren<{
  title: string;
  className?: string;
}>;

export type AccountManageBtnProps = {
  btn_type: "login" | "logout";
};

//---  < Props data />  ---//

export function HeaderSections(page_type: "LP" | "APP") {
  // switch (page_type) {
  //   case "LP":
  //     return [
  //       {
  //         name: "Home",
  //         path: "/",
  //       },
  //       {
  //         name: "About",
  //         path: "/about",
  //       },
  //       {
  //         name: "Contacts",
  //         path: "/contacts",
  //       },
  //     ];

  //   case "APP":
  return [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Dashboard",
      path: "/web-app",
    },
    {
      name: "vocabulary",
      path: "/web-app/vocabulary",
    },
  ];

  //   default:
  //     return [];
  // }
}
