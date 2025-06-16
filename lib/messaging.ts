import type { LineMessagingStyle } from "./data_types";

async function sendMessage(contents: LineMessagingStyle[]) {
  /**
   * < RETURN CASE />
   * {
   * status: "succeeded" | "no_friend" | "failed",
   * message: string
   }
   */
  if (contents.length > 0) {
    for (const content of contents) {
      try {
        const response = await fetch(
          "https://api.line.me/v2/bot/message/push",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
            },
            body: JSON.stringify(content),
          },
        );

        if (response.status === 403) {
          return {
            status: "no_friend",
            message: `This user ${content.to} isn't friend as LINEnglish official LINE account.`,
          };
        }

        if (!response.ok) {
          // Try to extract error body
          let errorBody = "";
          try {
            errorBody = await response.text();
          } catch {
            errorBody = "<Could not read error body>";
          }
          return {
            status: "failed",
            message: `Failed to send message: HTTP ${response.status} - ${errorBody}`,
          };
        }

        // const result = await response.json();
        // console.log(
        // `[--DEBUG--] sendMessage request result is : ${JSON.stringify(result)}`,
        // );

        return {
          status: "succeeded",
          message: "Sending message to LINE account succeeded",
        };
      } catch (error) {
        return {
          status: "failed",
          message: `[--ERROR--] An error occurred in sendMessage() for recipient ${content.to}: ${error instanceof Error ? error.message : JSON.stringify(error)}`,
        };
      }
    }
  }

  return {
    status: "failed",
    message: "[--ERROR--] contents was nothing...",
  };
}

export { sendMessage };
