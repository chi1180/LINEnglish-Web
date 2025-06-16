import Link from "next/link";
import type { ButtonProps } from "./props";

export default function Button(props: ButtonProps) {
  const style = {
    parent: [
      props.className,
      `h-20 w-48 rounded-md cursor-pointer hover:opacity-60 grid place-content-center font-medium ${props.fill ? "bg-(--primary)" : "bg-white"} ${props?.disable ? "opacity-60" : ""}`,
    ].join(" "),
    child: `text-center text-2xl tracking-wider ${props.fill ? "text-white" : "text-(--primary)"}`,
  };

  if (props.type === "button") {
    return (
      <button
        type="button"
        title={props.title}
        onClick={props.action}
        className={style.parent}
        disabled={props.disable}
      >
        <h3 className={style.child}>{props.text}</h3>
      </button>
    );
  }

  if (props.type === "link") {
    return (
      <Link
        href={props.href || ""}
        className={style.parent}
        title={props.title}
        target={props.target}
      >
        <h3 className={style.child}>{props.text}</h3>
      </Link>
    );
  }
}
