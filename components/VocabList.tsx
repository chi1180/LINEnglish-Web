import type { VocabListProps } from "./props";

export default function VocabList({ vocabData }: VocabListProps) {
  return (
    <div
      className={`w-full max-w-[1200px] h-full p-8 rounded-md shadow-xl ${vocabData.length > 0 ? "block" : "hidden"}`}
    >
      {vocabData.map((data) => {
        return (
          <fieldset
            key={data.word}
            className="border-2 border-(--primary) rounded-md py-2 px-6 my-3"
          >
            <legend className="text-4xl pb-2 px-2">{data.word}</legend>
            <table className="w-full">
              <tbody>
                <tr className="flex items-center gap-12">
                  <th className="text-xl">Phonetic</th>
                  <td className="text-xl">{data.phonetic}</td>
                  {[data.phonetics.filter(({ text, audio }) => audio)[0]].map(
                    (phonetic) => {
                      return phonetic.audio ? (
                        <td key={phonetic.audio}>
                          <audio
                            src={phonetic.audio}
                            autoPlay={false}
                            controls={true}
                          >
                            <track kind="captions" />
                          </audio>
                        </td>
                      ) : (
                        <div className="hidden" key={phonetic.text} />
                      );
                    },
                  )}
                </tr>

                {data.origin ? (
                  <tr>
                    <th className="text-xl">Origin</th>
                    <td className="text-xl">{data.origin}</td>
                  </tr>
                ) : (
                  <></>
                )}

                <tr>
                  <th className="text-xl">Meanings</th>
                  <tr>
                    {data.meanings.map(({ partOfSpeech, definitions }) => {
                      return (
                        <tr
                          key={partOfSpeech.concat(definitions[0].definition)}
                        >
                          <td>{partOfSpeech}</td>
                          <td>
                            {definitions.map(
                              ({ definition, example, synonyms, antonyms }) => {
                                return (
                                  <span key={data.word.concat(definition)}>
                                    <h4>{definition}</h4>
                                    <p
                                      className={
                                        example ? "font-bold" : "hidden"
                                      }
                                    >
                                      Example: {example}
                                    </p>
                                  </span>
                                );
                              },
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tr>
                </tr>
              </tbody>
            </table>
          </fieldset>
        );
      })}
    </div>
  );
}
