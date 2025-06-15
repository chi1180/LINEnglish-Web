"use client";

import { signIn, signOut } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";
import type { AccountManageBtnProps } from "./props";
import Button from "./Button";

const IMAGES = {
  base: "/line/btn_login_base.png",
  hover: "/line/btn_login_hover.png",
  press: "/line/btn_login_press.png",
};

export default function AccountManageBtn({ btn_type }: AccountManageBtnProps) {
  const [imageSrc, setImageSrc] = useState(IMAGES.base);

  const clickedHundler = () => {
    setImageSrc(IMAGES.press);

    setTimeout(() => {
      signIn("line", {
        callbackUrl: process.env.NEXT_PUBLIC_AUTH_CALLBACK_URL,
      });
    }, 250);
  };

  if (btn_type === "login") {
    return (
      <Image
        src={imageSrc}
        alt="Login with LINE"
        id="login-btn-image"
        onMouseEnter={() => setImageSrc(IMAGES.hover)}
        onMouseLeave={() => setImageSrc(IMAGES.base)}
        onClick={clickedHundler}
        width={274}
        height={79}
        className="cursor-pointer"
      />
    );
  }

  return <Button type="button" text="Logout" fill action={() => signOut()} />;
}
