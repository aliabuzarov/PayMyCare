"use client"

import React from "react"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, FileText, Shield, CheckCircle, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function UploadPage() {
  const router = useRouter()
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setUploadedFile(files[0])
    }
  }, [])

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        setUploadedFile(files[0])
        setError(null)
      }
    },
    []
  )

  const handleAnalyze = useCallback(() => {
    if (!uploadedFile) {
      setError("Please upload a bill before analyzing.")
      return
    }

    setIsAnalyzing(true)
    // Simulate analysis delay
    setTimeout(() => {
      router.push("/breakdown")
    }, 1500)
  }, [router, uploadedFile])

  return (
    <AppShell>
      <div className="flex flex-col items-center">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Understand your medical bills.
            <br />
            <span className="text-primary">Pay with confidence.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Turn confusing healthcare invoices into clear breakdowns, smart
            insights, and manageable payment plans.
          </p>
        </div>

        {/* Upload Card */}
        <Card className="w-full max-w-2xl border-2 border-dashed border-border bg-card shadow-sm">
          <CardContent className="p-8">
            <div
              className={cn(
                "relative flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all",
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border bg-muted/30",
                uploadedFile && "border-primary bg-primary/5"
              )}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handleFileChange}
                className="absolute inset-0 cursor-pointer opacity-0"
                aria-label="Upload medical bill"
              />

              {uploadedFile ? (
                <div className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {uploadedFile.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Drop your medical bill here
                    </p>
                    <p className="text-sm text-muted-foreground">
                      or click to browse (PDF or image)
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <Button
                size="lg"
                className="w-full gap-2 text-base"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !uploadedFile}
              >
                {isAnalyzing ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze My Bill
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>

              {error && (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>
                  Your data is processed securely. This is a demo using sample
                  data.
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="mt-16 grid w-full max-w-4xl gap-6 sm:grid-cols-3">
          <FeatureCard
            icon={<FileText className="h-6 w-6" />}
            title="Clear Breakdowns"
            description="See every charge itemized with plain-language explanations"
          />
          <FeatureCard
            icon={
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            }
            title="Smart Insights"
            description="Catch errors, find savings, and understand your coverage"
          />
          <FeatureCard
            icon={
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            }
            title="Payment Plans"
            description="Get personalized payment options that fit your budget"
          />
        </div>
      </div>
    </AppShell>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <Card className="border border-border bg-card shadow-sm">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
