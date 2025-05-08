import { getServerSession } from "next-auth";
import LoginBtn from "@/components/login-btn";
import { authOptions } from "../options";
import { redirect } from "next/navigation";

export default async function WebApp() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/web-app/sign-in");
  return (
    <div>
      <h1>Hello {session?.user?.name}</h1>
    </div>
  );
}
