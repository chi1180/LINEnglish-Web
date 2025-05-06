"use client";

import Header from "@/components/header";

export default function Home() {
  return (
    <>
      <Header />

      {/* Top image view */}
      <section className="w-full h-[calc(100vh-7rem)] relative *:absolute">
        <div className="w-full h-full bg-[url('/top-img.jpg')] bg-cover bg-center" />
        <div className="w-full h-full bg-black opacity-60 top-0" />
        <div className="w-full h-full flex flex-col items-center justify-center top-0">
          <div>
            <div>
              <h1 className="text-7xl md:text-9xl font-bold text-(--primary)">
                LINEnglish
              </h1>
              <h3 className="text-2xl md:text-3xl text-white md:text-end pt-12 md:pt-24">
                Continuable English learning_
              </h3>
            </div>

            <div className="inset-0 flex justify-end gap-8 md:gap-16 mt-48 *:h-20 *:w-full *:max-w-48 *:rounded-md *:cursor-pointer *:hover:opacity-60 *:grid *:place-content-center">
              {/* To about page link button */}
              <a className="bg-white" href="/about">
                <h3 className="text-2xl text-(--primary) tracking-wider">
                  About
                </h3>
              </a>

              {/* To contacts page link button */}
              <a className="bg-(--primary)" href="/contacts">
                <h3 className="text-2xl text-white tracking-wider">Contacts</h3>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
