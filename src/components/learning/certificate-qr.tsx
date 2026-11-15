"use client";

import { useEffect, useState } from "react";
import qrcode from "@/vendor/qrcode/svg-entry";

export function CertificateQr({ value }: { value: string }) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let live = true;
    qrcode.toString(value, {
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#14332f", light: "#00000000" },
    })
      .then((markup) => {
        if (live) setSvg(markup);
      })
      .catch(() => {
        if (live) setSvg("");
      });
    return () => {
      live = false;
    };
  }, [value]);

  return (
    <div
      className="grid size-28 place-items-center bg-[#fffdf8] p-1.5"
      aria-label="QR code to verify this certificate"
    >
      {svg ? (
        <div className="size-full [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <span className="text-[10px] text-[#5c5346]">QR</span>
      )}
    </div>
  );
}
