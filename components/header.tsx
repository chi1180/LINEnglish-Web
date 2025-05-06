"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [selected, setSelected] = useState("/");
  useEffect(() => {
    setSelected(getSelectedLinkPath());

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", scrolledHandler);
    }

    return () => {
      window.removeEventListener("scroll", scrolledHandler);
    };
  }, []);

  const [navOpened, setNavOpened] = useState(false);

  return (
    <header className="w-full h-28 bg-white px-4 py-6 flex items-center justify-around sticky top-0 z-50">
      <div className="h-full flex items-center gap-8">
        <div className="h-full aspect-square bg-[url('/logo.png')] bg-cover" />
        <h1 className="text-4xl">LINEnglish</h1>
      </div>

      <div
        className={`md:hidden h-2/3 aspect-square relative *:absolute *:w-full *:h-0.75 *:transition-all *:duration-300 ${navOpened ? "*:bg-(--primary) translate-y-4" : "*:bg-(--text-primary)"}`}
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
          {["Home", "About", "Contacts"].map((item, index) => (
            <li key={index.toString()}>
              <Link
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className={`${selected === item.toLowerCase() ? "text-(--primary)" : ""} text-2xl`}
              >
                {item}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

//---  < Set selected link path />  ---//

function getSelectedLinkPath() {
  if (typeof window !== "undefined") {
    const pathname = window.location.pathname;
    if (pathname === "/") return "home";
    return pathname.replace("/", "");
  }
  return "/";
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
