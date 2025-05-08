import Header from "@/components/header";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Header />

      <section className="p-4 md:p-16 lg:p-32 py-32 bg-(--text-primary)">
        <div className="max-w-[1200px] mx-auto">
          {/* Title */}
          <h1 className="text-7xl md:text-9xl font-bold text-(--primary)">
            About
          </h1>

          {/* Introduction */}
          <div className="*:text-2xl *:pb-6 md:*:pb-2 *:text-white pt-24">
            <p>
              LINEnglish is a service that works with LINE to deliver
              personalized English vocabulary quizzes to your LINE account every
              day.
            </p>
            <p>
              You can receive personalized English vocabulary quizzes every day.
            </p>
            <p>Busy students can continue studying.</p>
            <p>
              Plus, you can get an overview of your learning progress at the end
              of each week so you know how much you've learned.
            </p>
            <p>
              The great thing about this app is that it's completely free and
              offers a new way to learn English.
            </p>
            <p>Are you interested?</p>
          </div>

          {/* Concept */}
          <div className="pt-32">
            <h2 className="text-6xl text-white font-bold pb-12">Concept</h2>
            <div className="*:text-white">
              <p className="text-3xl">- Continuable English learning -</p>
              <p className="text-2xl pt-6 leading-10">
                Incorporate English learning into your life.
                <br />
                And make easily to continue.
              </p>
            </div>
          </div>

          {/* Target */}
          <div className="pt-32">
            <h2 className="text-6xl text-white font-bold pb-12">Target</h2>
            <div className="*:text-white">
              <ol className="*:list-disc *:pb-2 pl-6 text-2xl">
                <li>Students</li>
                <li>English vocabulary learner</li>
                <li>
                  Person thinks that learning English is difficult to continue
                </li>
                <li>LINE user</li>
              </ol>
            </div>
          </div>

          {/* Solve problem */}
          <div className="pt-32">
            <h2 className="text-6xl text-white font-bold pb-12">
              Solve problem
            </h2>
            <div className="*:text-white">
              <ol className="*:pb-2 text-2xl">
                <li>
                  <input
                    type="checkbox"
                    readOnly
                    checked={true}
                    className="mr-2"
                  />
                  Cannot continue English learning app
                </li>
                <li>
                  <input
                    type="checkbox"
                    readOnly
                    checked={true}
                    className="mr-2"
                  />
                  Want to get personalized English vocabulary questions
                </li>
                <li>
                  <input
                    type="checkbox"
                    readOnly
                    checked={true}
                    className="mr-2"
                  />
                  Want to start English learning more conveniently
                </li>
                <li>
                  <input
                    type="checkbox"
                    readOnly
                    checked={true}
                    className="mr-2"
                  />
                  Want to make a custom of English learning
                </li>
              </ol>
            </div>
          </div>

          {/* Good point */}
          <div className="pt-32">
            <h2 className="text-6xl text-white font-bold pb-12">Good point</h2>
            <div className="*:text-white">
              <ol className="*:list-decimal *:pb-2 pl-6 text-2xl">
                <li>You can add English vocabulary</li>
                <li>You can get weekly summary</li>
                <li>You can add vocabulary by photo</li>
                <li>You can learn conveniently and easily with LINE</li>
              </ol>
            </div>
          </div>

          {/* Platform */}
          <div className="pt-32">
            <h2 className="text-6xl text-white font-bold pb-12">Platform</h2>
            <div className="*:text-white">
              <p className="text-3xl">- Web app -</p>
              <p className="text-2xl pt-6 leading-10">
                Manage English vocabulary
              </p>
              {/* To web app link button */}
              <a
                className="bg-(--primary) my-6 h-20 w-48 rounded-md cursor-pointer hover:opacity-60 grid place-content-center"
                href="/web-app"
              >
                <h3 className="text-2xl text-white tracking-wider">Sign in</h3>
              </a>

              <p className="text-3xl pt-12">- LINE official account -</p>
              <p className="text-2xl pt-6 leading-10">
                Incorporate English learning into your life.
                <br />
                And make easily to continue.
              </p>
              {/* To LINE official account link button */}
              <a
                className="bg-white my-6 h-20 w-48 rounded-md cursor-pointer hover:opacity-60 grid place-content-center"
                href="/"
              >
                <h3 className="text-2xl text-(--primary) text-center tracking-wider">
                  LINE official account
                </h3>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-32 px-16 flex flex-col gap-24 lg:gap-0 md:flex-row text-center md:text-start items-center justify-around">
        <div className="w-32 aspect-square bg-[url('/logo.png')] bg-cover bg-center" />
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
              <a
                href="/web-app"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                Web app
              </a>
            </li>
            <li>
              <a
                href="/"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                LINE official account
              </a>
            </li>
          </ol>
          <ol className="flex flex-col gap-4">
            <p className="text-3xl pb-8">- Documents -</p>
            <li>
              <a
                href="/documents/user-agreement"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                User agreement
              </a>
            </li>
            <li>
              <a
                href="/documents/privacy-policy"
                className="text-2xl hover:text-(--primary) transion-all duration-300"
              >
                Privacy policy
              </a>
            </li>
          </ol>
        </div>
      </footer>
    </>
  );
}
