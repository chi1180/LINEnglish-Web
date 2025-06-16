import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="w-full py-32 px-16 flex flex-col gap-24 lg:gap-0 md:flex-row text-center md:text-start items-center justify-around">
        <div className="flex flex-col items-center gap-6">
          <div className="w-32 aspect-square bg-[url('/logo.png')] bg-cover bg-center" />
          <p>
            <span className="text-primary font-bold">Continuable -</span>{" "}
            English learning_
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-36 lg:gap-20">
          <ol className="flex flex-col gap-4">
            <p className="text-3xl pb-8">- Site location -</p>
            {["Home", "About", "Contacts"].map((item, index) => (
              <li key={index.toString()}>
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-2xl hover:text-(--primary) transion-all duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ol>
          <ol className="flex flex-col gap-4">
            <p className="text-3xl pb-8">- Platform -</p>
            <li>
              <Link
                href="/web-app"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                Web app
              </Link>
            </li>
            <li>
              <Link
                href="https://lin.ee/td3leEp"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
                target="_blank"
              >
                LINE official account
              </Link>
            </li>
          </ol>
          <ol className="flex flex-col gap-4">
            <p className="text-3xl pb-8">- Documents -</p>
            <li>
              <Link
                href="/documents/user-agreement"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                User agreement
              </Link>
            </li>
            <li>
              <Link
                href="/documents/privacy-policy"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                Privacy policy
              </Link>
            </li>
          </ol>
        </div>
      </footer>
    </>
  );
}
