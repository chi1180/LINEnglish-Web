"use client";
import { useSession } from "next-auth/react";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";
import AccountProfile from "@/components/account_profile";
import type { ExtendedSession } from "@/lib/data_types";
import ItemContainer from "@/components/ItemContainer";
import Button from "@/components/Button";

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
        <ItemContainer title="Account" className="w-full">
          {session ? (
            <AccountProfile
              user_info={extendedSession.user}
              access_token={extendedSession.lineAccessToken || ""}
            />
          ) : (
            <Button type="link" href="/web-app/sign-in" text="Sign in" fill />
          )}
        </ItemContainer>
      </main>
    </>
  );
}
