import { NextResponse } from "next/server"
import { analyzeBill } from "@/lib/ai"
import { DEMO_BILL_ID, getBill, saveAnalyzedBill } from "@/lib/mock-store"

export async function GET() {
  const stored = getBill(DEMO_BILL_ID)
  if (stored) {
    return NextResponse.json(stored.breakdown)
  }

  // If someone refreshes before upload, still return deterministic demo data.
  const analyzed = analyzeBill("sample.pdf")
  saveAnalyzedBill(DEMO_BILL_ID, analyzed, "sample.pdf")
  return NextResponse.json(analyzed.bill)
}

