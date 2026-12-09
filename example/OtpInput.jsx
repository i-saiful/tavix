"use client";

import { OtpInput } from "tavix";

export default function OtpInputComponent() {
  return (
    <OtpInput
      length={6}
      onChange={(value) => {
        console.log("OTP:", value);
      }}
      onComplete={(value) => {
        console.log("OTP completed:", value);
      }}
    />
  );
}
