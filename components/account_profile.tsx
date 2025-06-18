"use client";

import { getAccountProfile } from "@/lib/account_utils";
import type { ApiResponseStyle, LineUserProf } from "@/lib/data_types";
import { initialClient } from "@/lib/db/initial";
import type { Database } from "@/lib/db/supabase_db_types";
import { addUserinfo, checkUserinfo } from "@/lib/db/user";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import AccountManageBtn from "./account-manage-btn";
import Button from "./Button";
import type { AccountProfProps } from "./props";

export default function AccountProfile({
  user_info,
  access_token,
}: AccountProfProps) {
  const [userInfo, setUserInfo] = useState<LineUserProf | undefined>();
  const [sendProcessing, setSendProcessing] = useState(false);

  useEffect(() => {
    try {
      checkUserinfo(user_info.lineUserId || "").then((result) => {
        // console.log(
        // `[--DEBUG--] checkUserinfo result is ${JSON.stringify(result)}`,
        // );

        if (result.length > 0) {
          const gotUserInfo = {
            userId: user_info.lineUserId,
            displayName: user_info.name,
            statusMessage: result.at(0)?.status_message,
            pictureUrl: user_info.image,
          };
          setUserInfo(gotUserInfo);
        } else {
          getAccountProfile(access_token).then((result) => {
            if (result) {
              setUserInfo(result);
              // console.log(`[--DEBUG--] result is ${JSON.stringify(result)}`);
              const formattedForDB: Database["public"]["Tables"]["users"]["Insert"] =
                {
                  display_name: result.displayName,
                  line_user_id: result.userId,
                  picture_url: result.pictureUrl,
                  status_message: result.statusMessage,
                };
              addUserinfo(formattedForDB).then((result) => {
                console.log(
                  `[--DEBUG--] addUserinfo result is ${JSON.stringify(result)}`,
                );
              });
            }
          });
        }
      });
    } catch (error) {
      console.log(
        `[--ERROR--] An error occared in AccountProfile() as : ${error}`,
      );
    }
  }, [access_token, user_info.image, user_info.lineUserId, user_info.name]);

  const testMessageHundler = () => {
    try {
      setSendProcessing(true);

      const request_contents = [
        {
          to: userInfo?.userId || "",
          messages: [
            {
              type: "text",
              text: "It's a test message.\nIf you could see this message after you clicked [Test message] button in web site, It means our try ware sucseeded.🎉",
            },
          ],
        },
      ];

      fetch("/api/messaging", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request_contents),
      }).then(async (response) => {
        if (response.ok) {
          const result = (await response.json()) as ApiResponseStyle;
          // console.log(
          // `[--DEBUG--] sendMessage result is : ${JSON.stringify(result)}`,
          // );
          if (result.status === "succeeded") {
            alert(
              "We send a test message for you successfly😀\nLet's check your LINE message!",
            );
          } else {
            const messages = {
              failed: "Something went wrong🤖\nPlease try again late😢",
              no_friend:
                "You are not friend of LINEnglish official account.\nPlease make us as a your friend on LINE😩",
            };
            alert(messages[result.status]);
          }
        }
      });
    } catch (error) {
      console.log(
        `[--ERROR--] An error occared in testMessage Hundler as : ${error}`,
      );
    } finally {
      setSendProcessing(false);
    }
  };

  const goOffHandler = () => {
    const conf = confirm("Are you want to go off LINEnglish?🧳");
    if (conf && userInfo?.userId) {
      const supabase = initialClient();
      supabase
        .from("users")
        .delete()
        .eq("line_user_id", userInfo?.userId)
        .then((error) => {
          if (error.error) {
            console.log(
              `[--ERROR--] In goOffHandler() as : ${JSON.stringify(error)}`,
            );
          } else {
            signOut();
          }
        });
    }
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="w-full min-w-[400] aspect-[3/4] rounded-md shadow-md flex flex-col items-center justify-center gap-24 py-12">
        <div className="w-full bg-cover bg-center flex flex-col items-center gap-12">
          <Image
            src={user_info.image || ""}
            width={124}
            height={124}
            className="rounded-full"
            alt="User profile image"
          />
          <h3 className="text-3xl">{user_info.name}</h3>
          <span className="bg-primary h-0.5 w-1/3 -my-6" />
          {userInfo && <p>{userInfo.statusMessage}</p>}
        </div>

        <AccountManageBtn btn_type="logout" />
      </div>

      <div className="w-full">
        <ol className="flex flex-col items-center gap-8 *:w-full *:*:w-full">
          <li>
            <Button
              type="button"
              text={sendProcessing ? "Now sending..." : "Test message"}
              fill
              title="Send a test message to your LINE account📨"
              action={() => testMessageHundler()}
              disable={sendProcessing}
              className="w-full"
            />
          </li>
          <li>
            <Button
              type="link"
              text="Add official account"
              fill
              title="Add LINEnglish offisial account as your LINE friend😁"
              href="https://lin.ee/td3leEp"
              target="_blank"
            />
          </li>
          <li>
            <Button
              type="button"
              text="Go off"
              fill
              title="Go off LINEnglish service🫂"
              className="bg-red-600"
              action={() => goOffHandler()}
            />
          </li>
        </ol>
      </div>
    </div>
  );
}
