import Link from "next/link";

export default function AuthError() {
  return (
    <div className="w-full h-[100vh] grid place-content-center">
      <div className="flex flex-col items-center justify-center px-24 py-16 bg-(--primary) *:text-white">
        <h1 className="text-6xl">401 Unauthorised</h1>
        <hr className="my-4 h-0.5 w-96" />
        <p className="text-2xl">Um...Something went to wrong :(</p>
        <Link className="text-sm pt-12 hover:underline" href="/">
          LINEnglish
        </Link>
      </div>
    </div>
  );
}
