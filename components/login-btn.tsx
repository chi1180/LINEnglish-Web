"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";

const IMAGES = {
  base: "/line/btn_login_base.png",
  hover: "/line/btn_login_hover.png",
  press: "/line/btn_login_press.png",
};

export default function LoginBtn() {
  const [imageSrc, setImageSrc] = useState(IMAGES.base);

  const clickedHundler = () => {
    setImageSrc(IMAGES.press);

    setTimeout(() => {
      signIn("line", { callbackUrl: "http://localhost:3000/web-app" });
    }, 250);
  };

  return (
    <div className="w-full h-[100vh] grid place-content-center">
      <Image
        src={imageSrc}
        alt="Login with LINE"
        id="login-btn-image"
        onMouseEnter={() => setImageSrc(IMAGES.hover)}
        onMouseLeave={() => setImageSrc(IMAGES.base)}
        onClick={clickedHundler}
        width={274}
        height={79}
      />
    </div>
  );
}
