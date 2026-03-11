import type { Metadata } from "next"

import { LoginPageContent } from "@/components/pages/login-page"

export const metadata: Metadata = {
  title: "Login",
}

export default function LoginPage() {
  return <LoginPageContent />
}
