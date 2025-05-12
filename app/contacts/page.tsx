import Header from "@/components/header";
import { HeaderSections } from "@/components/props";

export default function Contacts() {
  return (
    <>
      <Header sections={HeaderSections("LP")} />
      <iframe
        src="https://storm-balaur-bab.notion.site/ebd/1eb06429d04e80539025c15ee5808e3d"
        className="w-full h-[calc(100vh-64px)]"
        title="LINEnglish form"
      />
    </>
  );
}
