import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";

export default function About() {
  return (
    <>
      <Header sections={HeaderSections("LP")} />

      <section className="p-4 md:p-16 lg:p-32 py-32 !bg-(--text)">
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
              <p className="text-2xl py-6 leading-10">
                Manage English vocabulary
              </p>
              {/* To web app link button */}
              <Button type="link" href="/web-app" fill={true} text="Web app" />

              <p className="text-3xl pt-12">- LINE official account -</p>
              <p className="text-2xl py-6 leading-10">
                Incorporate English learning into your life.
                <br />
                And make easily to continue.
              </p>
              {/* To LINE official account link button */}
              <Button
                type="link"
                href="https://lin.ee/td3leEp"
                text="LINE official account"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
