import type { Session } from "next-auth";

//---  < Data type for lib functions />  ---//

/* Response data type of free dictionary API */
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

export interface ExtendedSession extends Session {
  lineAccessToken?: string;
  user: LineUserInfo;
}

export interface LineUserInfo {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  lineUserId?: string;
}

export interface LineUserProf {
  userId: string;
  displayName: string;
  statusMessage: string;
  pictureUrl: string;
}

// profile.line-scdn.net
