import type { DictApiResponseCase } from "../data_types";

const DICTIONARY_END_POINT = process.env.NEXT_PUBLIC_DICTIONARY_END_POINT || "";

async function getVocabData(vocabulary: string) {
  try {
    // At first, check word table in Supabase DB
    // TODO

    // If couldn't find, fetch from dictionary API
    const response = await fetch(`${DICTIONARY_END_POINT}${vocabulary}`);
    const result: DictApiResponseCase[] = await response.json();

    if (result.length > 0) {
      if (result[0]?.title) {
        return {
          message: "Failed to get means from dictionary",
          status: 500,
          error: result,
        };
      }
    }

    return {
      message: "Succeeded to get means from dictionary",
      status: 200,
      result: result,
    };
  } catch (error) {
    return {
      message: "Failed to get means from dictionary",
      status: 500,
      error: error,
    };
  }
}

export { getVocabData };
