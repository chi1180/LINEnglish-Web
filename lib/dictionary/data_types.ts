export type DictApiResponseCase = {
  word: string;
  phonetic: string;
  phonetics: {
    text: string;
    audio?: string;
  }[];
  origin: string;
  meanings: {
    partOfSpeech: string;
    definitions: {
      definition: string;
      example: string;
      synonyms: [];
      antonyms: [];
    }[];
  }[];

  /* when couldn't find the word */
  title?: string;
  message?: string;
  resolution?: string;
};
