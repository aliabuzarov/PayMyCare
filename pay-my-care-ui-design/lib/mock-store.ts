import type { AnalyzedBill, BillBreakdown, BillInsight } from "@/lib/ai"

type StoredBill = {
  fileName: string
  breakdown: BillBreakdown
  insights: BillInsight[]
  createdAt: number
}

// In-memory store (demo only). Resets on server restart.
const bills = new Map<number, StoredBill>()

export const DEMO_BILL_ID = 1

export function saveAnalyzedBill(
  billId: number,
  analyzed: AnalyzedBill,
  fileName: string
) {
  bills.set(billId, {
    fileName,
    breakdown: analyzed.bill,
    insights: analyzed.insights,
    createdAt: Date.now(),
  })
}

export function getBill(billId: number) {
  return bills.get(billId)
}

