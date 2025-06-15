"use client";

import Image from "next/image";
import type { AccountProfProps } from "./props";
import AccountManageBtn from "./account-manage-btn";
import { getAccountProfile } from "@/lib/account_utils";
import { useEffect, useState } from "react";
import type { LineUserProf } from "@/lib/data_types";

export default function AccountProfile({
  user_info,
  access_token,
}: AccountProfProps) {
  const [userInfo, setUserInfo] = useState<LineUserProf | undefined>();

  useEffect(() => {
    try {
      getAccountProfile(access_token).then((result) => {
        if (result) {
          setUserInfo(result);
          console.log(`[--DEBUG--] result is ${JSON.stringify(result)}`);
        }
      });
    } catch (error) {
      console.log(
        `[--ERROR--] An error occared in AccountProfile() as : ${error}`,
      );
    }
  }, [access_token]);

  return (
    <div className="w-full min-w-[400px] aspect-[3/4] rounded-md shadow-md flex flex-col items-center justify-center gap-24">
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
  );
}
