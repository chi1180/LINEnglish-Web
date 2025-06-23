"use client";

import Button from "@/components/Button";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";
import { VocabList } from "@/components/VocabList";
import type { DictApiResponseCase, VocabDataType } from "@/lib/data_types";
import { getVocabData } from "@/lib/dictionary/getData";
import { IndexedDBManager } from "@/lib/indexedDB";
import { useEffect, useId, useState } from "react";
import toast from "react-hot-toast";

export default function Vocabulary() {
  const [vocabData, setVocabData] = useState<DictApiResponseCase[] | []>([]);
  const [btnAble, setBtnAble] = useState(true);

  const vocabInpId = useId();

  useEffect(() => {
    const _indexedDB = new IndexedDBManager("linenglish", "vocabularies");

    const vocabDataUpdata = () => {
      if (typeof window !== "undefined") {
        _indexedDB.readAll().then((data) => {
          const savedVocabData = data as VocabDataType[];
          if (savedVocabData.length > 0) {
            console.log(
              `[--DEBUG--] indexedDb data is ${JSON.stringify(savedVocabData)}`,
            );
            setVocabData(
              savedVocabData.map((vd: VocabDataType) => vd.data).reverse(),
            );
          }
        });
      }
    };

    vocabDataUpdata();
  }, []);

  function buttonHandler() {
    const vocabInp = document.getElementById(vocabInpId) as HTMLInputElement;
    const word = vocabInp.value.trim();
    if (word === "") {
      toast.error("Please enter some vocabulary.");
    } else if (word.includes(" ")) {
      toast.error("Please enter only one vocabulary.");
    } else if (vocabData.filter((vocab) => vocab.word === word).length > 0) {
      toast.error("This word is already exists.");
    } else {
      setBtnAble(false);

      // TODO ::: Implement logic to check if word exists in SupabaseDB

      getVocabData(word).then((result) => {
        if (result.status === 200) {
          toast.success(result.message);
          console.log(
            `[--Info--] ${result.message} @ buttonHandler\n${JSON.stringify(result.result)}`,
          );

          if (result.result && result.result.length > 0) {
            setVocabData(result.result.concat(vocabData)); // CAUTION!
            const resData = result.result.at(0) as DictApiResponseCase;
            const _indexedDB = new IndexedDBManager(
              "linenglish",
              "vocabularies",
            );
            _indexedDB.create(resData);
            toast.success("New vocabulary data were saved!");
          }
        } else {
          toast.error(result.message);
          console.log(
            `[--ERROR--] ${result.message} @ buttonHandler\n${JSON.stringify(result.result)}`,
          );
        }

        vocabInp.value = "";
        setBtnAble(true);
      });
    }
  }

  return (
    <>
      <Header sections={HeaderSections()} />

      {/* top section */}
      <div className="w-screen py-44 flex flex-col items-center justify-center">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <h3 className="text-2xl pb-0.5">Vocabulary</h3>
          <input
            type="text"
            id={vocabInpId}
            placeholder="Enter new vocabulary here"
            className="text-2xl p-2 shadow-md focus:outline-0 border-2 focus:border-(--primary) border-gray-200 rounded-md max-w-screen"
          />
        </div>

        <Button
          type="button"
          fill={true}
          text="Get mean"
          action={() => buttonHandler()}
          className="my-12"
          disable={!btnAble}
        />

        <VocabList data={vocabData} />
      </div>
    </>
  );
}
