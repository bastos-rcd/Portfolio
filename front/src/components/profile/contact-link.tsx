import { useState } from "react";

import type { ContactLink as ContactLinkData } from "@/lib/types";

const styles =
  "relative flex size-11 items-center justify-center rounded-2xl border border-border bg-icon text-xl text-primary transition hover:border-accent hover:text-accent";

interface ContactLinkProps {
  link: ContactLinkData;
}

export default function ContactLink({ link }: ContactLinkProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(link.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (link.type === "copy") {
    return (
      <button type="button" onClick={copy} className={styles}>
        <i className={link.icon} />
        <span
          role="status"
          className={
            copied
              ? "absolute -bottom-10 left-1/2 -translate-x-1/2 rounded-lg bg-accent p-1.5 text-xs whitespace-nowrap text-accent-text"
              : "sr-only"
          }
        >
          {copied ? "Copié !" : ""}
        </span>
      </button>
    );
  }

  return (
    <a href={link.value} target="_blank" className={styles}>
      <i className={link.icon} />
    </a>
  );
}
