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

export type VocabDataType = {
  word: string;
  data: DictApiResponseCase;
  added_at: string;
  last_questioned_at: string;
  correct_count: number;
  question_count: number;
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
  userId?: string | null;
  displayName?: string | null;
  statusMessage?: string | null;
  pictureUrl?: string | null;
}

export interface LineMessagingStyle {
  to: string;
  messages: {
    type: string;
    text: string;
  }[];
}

export interface SendMessageVal {
  access_token: string;
  contents: LineMessagingStyle[];
}

export interface ApiResponseStyle {
  status: "succeeded" | "failed" | "no_friend";
  message: string;
}
