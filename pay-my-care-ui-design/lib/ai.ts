export type BillService = {
  name: string
  category: string
  cost: number
}

export type BillBreakdown = {
  provider: string
  date: string // ISO-ish date for demo
  services: BillService[]
  insuranceCovered: number
  patientResponsibility: number
}

export type BillInsight = {
  type: "duplicate" | "insurance" | "plan"
  text: string
}

export type AnalyzedBill = {
  bill: BillBreakdown
  insights: BillInsight[]
}

/**
 * Deterministic mock "AI" analyzer for hackathon demo purposes.
 * Uploading any file returns the same bill breakdown + insights.
 */
export function analyzeBill(_fileName: string): AnalyzedBill {
  return {
    bill: {
      provider: "City Hospital",
      date: "2026-01-28",
      services: [
        { name: "Blood Test", category: "Lab", cost: 120 },
        { name: "MRI Scan", category: "Imaging", cost: 800 },
        { name: "Consultation", category: "Doctor", cost: 200 },
      ],
      insuranceCovered: 600,
      patientResponsibility: 520,
    },
    insights: [
      { type: "duplicate", text: "Duplicate charge detected for Blood Test" },
      { type: "insurance", text: "Insurance may cover additional service" },
      { type: "plan", text: "6-month payment plan reduces monthly burden" },
    ],
  }
}

