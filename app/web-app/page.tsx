"use client";
import AccountProfile from "@/components/account_profile";
import Button from "@/components/Button";
import Header from "@/components/header";
import ItemContainer from "@/components/ItemContainer";
import { HeaderSections } from "@/components/props";
import type { ExtendedSession } from "@/lib/data_types";
import { useSession } from "next-auth/react";

export default function WebApp() {
  const { data: session, status } = useSession();
  /* Louding */
  if (status === "loading") {
    // TODO : [ ] Make loading component.
  }

  /* Show dashboard if user were already authenticated */
  const extendedSession = session as ExtendedSession;
  // TODO : [ ] Make dashboard component.
  // TODO : [ ] Make web-app header component.
  return (
    <>
      <Header sections={HeaderSections("APP")} />

      <main className="p-12">
        <div className="flex gap-12">
          <ItemContainer title="Account" className="w-fit aspect-square">
            {session ? (
              <AccountProfile
                user_info={extendedSession.user}
                access_token={extendedSession.lineAccessToken || ""}
              />
            ) : (
              <Button type="link" href="/web-app/sign-in" text="Sign in" fill />
            )}
          </ItemContainer>

          <div className="flex flex-col gap-12 w-full">
            <ItemContainer title="All vocabularies">
              <h3 className="text-4xl -mt-4">
                <span className="text-7xl text-primary pr-2">0</span>
                Vocabs
              </h3>
            </ItemContainer>

            <div className="flex gap-12">
              <ItemContainer
                title="Worked question amount"
                className="flex gap-8 w-fit"
              >
                {["Yesterday", "Today"].map((d) => (
                  <div
                    className="w-48 aspect-video rounded-md border border-primary flex flex-col items-center"
                    key={d}
                  >
                    <h3 className="text-3xl text-accent bg-primary w-full text-center py-3">
                      {d}
                    </h3>
                    <span className="text-7xl text-primary mt-4 mb-6">0</span>
                  </div>
                ))}
              </ItemContainer>

              <ItemContainer title="Remainder" className="w-full flex gap-8">
                {["Question", "Summary"].map((d) => (
                  <div
                    className="w-full rounded-md border border-primary flex flex-col items-center"
                    key={d}
                  >
                    <h3 className="text-3xl text-accent bg-primary w-full text-center py-3">
                      {d}
                    </h3>
                    <span className="text-7xl text-primary mt-4 mb-6">
                      {new Date().getMonth() + 1}/{new Date().getDate()}
                    </span>
                  </div>
                ))}
              </ItemContainer>
            </div>

            <ItemContainer title="Weaker vocabularies">
              <ul className="list-decimal flex flex-col gap-4 pl-10 *:text-primary *:text-4xl">
                {[
                  "Evaluate",
                  "Complexity",
                  "Environment",
                  "Stack",
                  "Sticky",
                ].map((w) => (
                  <li key={w}>
                    <h2 className="text-4xl text-primary mb-4 bg-accent p-2 rounded-md">
                      {w}
                    </h2>

                    <div className="flex gap-24">
                      {["Last answered", "Correct rate"].map((item) => (
                        <div key={item} className="flex">
                          <div className="py-1 px-2 rounded-tl-md rounded-bl-md pt-0 bg-primary text-3xl text-center text-accent">
                            {item}
                          </div>
                          <div className="text-2xl pt-1.5 text-black pl-2">
                            {item === "Last answered" ? "6/13" : "23.4%"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </ItemContainer>
          </div>
        </div>
      </main>
    </>
  );
}
