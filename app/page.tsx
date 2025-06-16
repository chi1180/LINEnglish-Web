"use client";

import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";

export default function Home() {
  return (
    <>
      <Header sections={HeaderSections("LP")} />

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

            <div className="inset-0 flex justify-end gap-8 md:gap-16 mt-48 *:w-full *:max-w-48">
              {/* {/* To about page link button */}
              <Button type="link" href="/about" fill={false} text="About" />

              {/* To contacts page link button */}
              <Button
                type="link"
                href="/contacts"
                fill={true}
                text="Contacts"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
