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
              <h1 className="text-9xl font-bold text-(--primary)">
                LINEnglish
              </h1>
              <h3 className="text-3xl text-white text-end pt-24">
                Continuable English learning_
              </h3>
            </div>

            <div className="inset-0 h-20 flex justify-end gap-16 mt-48 *:h-full *:w-48 *:rounded-md *:cursor-pointer *:hover:opacity-60">
              {/* To about page link button */}
              <button
                className="bg-white"
                type="button"
                onClick={() => (window.location.href = "/about")}
              >
                <h3 className="text-2xl text-(--primary) tracking-wider">
                  About
                </h3>
              </button>

              {/* To contacts page link button */}
              <button
                className="bg-(--primary)"
                type="button"
                onClick={() => (window.location.href = "/contacts")}
              >
                <h3 className="text-2xl text-white tracking-wider">Contacts</h3>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
