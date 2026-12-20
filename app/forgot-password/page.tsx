"use client";

import { sendPasswordResetEmail } from "firebase/auth";
import ForgotPasswordScreenV3 from "@/components/redesign/ForgotPasswordScreenV3";
import { auth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  return (
    <ForgotPasswordScreenV3
      onSendReset={(email) => sendPasswordResetEmail(auth, email)}
    />
  );
}
