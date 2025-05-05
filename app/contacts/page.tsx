import Header from "@/components/header";

export default function About() {
  return (
    <>
      <Header />
      <div className="w-full h-[100vh] flex flex-col items-center justify-center gap-10">
        <h1 className="text-8xl center">Contacts</h1>
        <p className="text-2xl center">This is the about page.</p>
      </div>
    </>
  );
}
