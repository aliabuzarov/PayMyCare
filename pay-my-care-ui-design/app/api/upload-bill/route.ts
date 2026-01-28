import { NextResponse } from "next/server"
import { analyzeBill } from "@/lib/ai"
import { DEMO_BILL_ID, saveAnalyzedBill } from "@/lib/mock-store"

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || ""

    let fileName = "sample.pdf"

    // Accept multipart/form-data uploads (mock).
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData()
      const file = form.get("file")
      if (file && typeof file === "object" && "name" in file) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        fileName = String((file as any).name || fileName)
      }
    } else {
      // Also accept JSON body for flexibility in demos.
      try {
        const body = (await req.json()) as { fileName?: string }
        if (body?.fileName) fileName = body.fileName
      } catch {
        // ignore
      }
    }

    const analyzed = analyzeBill(fileName)
    saveAnalyzedBill(DEMO_BILL_ID, analyzed, fileName)

    return NextResponse.json({ billId: DEMO_BILL_ID, fileName })
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to upload/analyze bill (demo mock)." },
      { status: 500 }
    )
  }
}

