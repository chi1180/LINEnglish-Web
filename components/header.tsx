"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeaderProps } from "./props";

export default function Header({ sections }: HeaderProps) {
  /* Type of selected state is url path of each sections. */
  const [selected, setSelected] = useState(sections[0].path);
  useEffect(() => {
    setSelected(getSelectedLinkPath({ sections }) || "");

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", scrolledHandler);
    }

    return () => {
      window.removeEventListener("scroll", scrolledHandler);
    };
  }, [sections]);

  const [navOpened, setNavOpened] = useState(false);

  return (
    <header className="w-full h-28 bg-white px-4 py-6 flex items-center justify-around sticky top-0 z-50">
      <div className="h-full flex items-center gap-8">
        <div className="h-full aspect-square bg-[url('/logo.png')] bg-cover" />
        <h1 className="text-4xl">LINEnglish</h1>
      </div>

      <div
        className={`md:hidden h-2/3 aspect-square relative *:absolute *:w-full *:h-0.75 *:transition-all *:duration-300 ${navOpened ? "*:bg-(--primary) translate-y-4" : "*:bg-(--text)"}`}
        onClick={() => setNavOpened(!navOpened)}
        onKeyUp={() => {}}
      >
        <span className={navOpened ? "rotate-45" : "top-1/4"} />
        <span className={navOpened ? "-rotate-45" : "bottom-1/4"} />
      </div>

      <nav
        className={`md:block ${navOpened ? "block absolute top-32 right-0 bg-white shadow-md rounded-l-md h-auto px-2 py-4" : "hidden h-full"}`}
      >
        <ol className="h-full items-center gap-8 flex-col md:flex-row flex">
          {sections.map(({ name, path }) => (
            <li key={path}>
              <Link
                href={path}
                className={`${selected === path ? "text-(--primary)" : ""} text-2xl`}
              >
                {name}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

//---  < Set selected link path />  ---//

function getSelectedLinkPath({ sections }: HeaderProps) {
  if (typeof window !== "undefined") {
    const pathname = window.location.pathname;
    const thisSection = sections.filter(({ name, path }) => path === pathname);
    if (thisSection.length > 0) return thisSection[0].path;
  }
}

//---  < Set shadow when scrolled function />  ---//

function scrolledHandler() {
  const header = document.querySelector("header");
  if (!header) return;

  const scrollY = window.scrollY;
  if (scrollY > 0) {
    header.classList.add("shadow-md");
  } else {
    header.classList.remove("shadow-md");
  }
}
