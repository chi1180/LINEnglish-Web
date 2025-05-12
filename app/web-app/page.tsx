"use client";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";

export default function WebApp() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    /* If user didn't authenticated */
    if (status === "unauthenticated") {
      router.push("/web-app/sign-in");
    }
  }, [status, router]);

  /* Louding */
  if (status === "loading") {
    // TODO : [ ] Make loading component.
  }

  /* Show dashboard if user were already authenticated */
  if (session) {
    // TODO : [ ] Make dashboard component.
    // TODO : [ ] Make web-app header component.
    return (
      <>
        <Header sections={HeaderSections("APP")} />

        <div className="h-screen flex items-center flex-col">
          <h1 className="text-9xl">Dashboard</h1>
          <h1 className="text-3xl">Here is dashboard page_</h1>
        </div>
      </>
    );
  }
}
