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

  return (
    <header className="w-full h-28 px-4 py-6 flex items-center justify-around sticky top-0">
      <div className="h-full flex items-center gap-8">
        <div className="h-full aspect-square bg-[url('/logo.png')] bg-cover" />
        <h1 className="text-4xl">LINEnglish</h1>
      </div>

      <nav className="h-full">
        <div className="h-full aspect-square relative *:absolute *:bg-(--primary)">
          <span className="top-1/4 w-full h-1 absolute" />
          <span className="top-3/4 w−full h-1 absolute" />
        </div>
        <ol className="h-full items-center gap-8 md:flex hidden">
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
