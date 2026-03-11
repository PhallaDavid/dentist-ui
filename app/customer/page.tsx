import type { Metadata } from "next"

import { CustomerPageContent } from "@/components/pages/customer-page"

export const metadata: Metadata = {
  title: "Customer",
}

export default function CustomerPage() {
  return <CustomerPageContent />
}
