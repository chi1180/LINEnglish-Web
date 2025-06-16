import type { LineMessagingStyle } from "@/lib/data_types";
import { sendMessage } from "@/lib/messaging";

export async function POST(req: Request) {
  const body = (await req.json()) as LineMessagingStyle[];
  // console.log(`[--DEBUG--] request content is : ${JSON.stringify(body)}`);

  try {
    const result = await sendMessage(body);
    // console.log(
    // `[--DEBUG--] sendMessage function result is : ${JSON.stringify(result)}`,
    // );

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log(
      `[--ERROR--] An error occared in /api/messagin POST as : ${JSON.stringify(error)}`,
    );

    return new Response(
      JSON.stringify({
        success: false,
        message: `[--ERROR--] An error occared in /api/messagin POST as : ${JSON.stringify(error)}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
