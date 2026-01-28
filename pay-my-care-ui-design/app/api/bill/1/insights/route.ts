import { NextResponse } from "next/server"
import { analyzeBill } from "@/lib/ai"
import { DEMO_BILL_ID, getBill, saveAnalyzedBill } from "@/lib/mock-store"

export async function GET() {
  const stored = getBill(DEMO_BILL_ID)
  if (stored) {
    return NextResponse.json(stored.insights)
  }

  // Deterministic fallback for direct navigation.
  const analyzed = analyzeBill("sample.pdf")
  saveAnalyzedBill(DEMO_BILL_ID, analyzed, "sample.pdf")
  return NextResponse.json(analyzed.insights)
}

