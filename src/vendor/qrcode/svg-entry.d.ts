declare module "@/vendor/qrcode/svg-entry" {
  const qrcode: {
    toString(
      text: string,
      options?: {
        margin?: number;
        errorCorrectionLevel?: "L" | "M" | "Q" | "H";
        color?: { dark?: string; light?: string };
      },
    ): Promise<string>;
  };
  export default qrcode;
}
