import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ plan: "6 months", monthlyPayment: "$87", interest: "0%" })
}

