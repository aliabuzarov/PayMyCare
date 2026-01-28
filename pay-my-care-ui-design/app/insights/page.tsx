"use client"

import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockInsights } from "@/lib/mock-data"
import { AlertTriangle, Lightbulb, TrendingDown, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

const insightIcons = {
  warning: AlertTriangle,
  tip: Lightbulb,
  savings: TrendingDown,
}

const insightStyles = {
  warning: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  tip: {
    bg: "bg-primary/5",
    border: "border-primary/20",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  savings: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
}

export default function InsightsPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Smart Insights
            </h1>
          </div>
          <p className="mt-2 text-muted-foreground">
            We analyzed your bill and found some things you should know about.
          </p>
        </div>

        {/* Insights Summary */}
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryPill
            count={1}
            label="Potential Issue"
            color="text-amber-600"
            bgColor="bg-amber-100"
          />
          <SummaryPill
            count={1}
            label="Coverage Tip"
            color="text-primary"
            bgColor="bg-primary/10"
          />
          <SummaryPill
            count={1}
            label="Savings Found"
            color="text-emerald-600"
            bgColor="bg-emerald-100"
          />
        </div>

        {/* Insight Cards */}
        <div className="space-y-4">
          {mockInsights.map((insight) => {
            const Icon = insightIcons[insight.type as keyof typeof insightIcons]
            const styles = insightStyles[insight.type as keyof typeof insightStyles]

            return (
              <Card
                key={insight.id}
                className={`border ${styles.border} ${styles.bg} shadow-sm transition-shadow hover:shadow-md`}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${styles.iconBg}`}
                    >
                      <Icon className={`h-6 w-6 ${styles.iconColor}`} />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold text-foreground">
                        {insight.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {insight.description}
                      </p>
                      <button
                        type="button"
                        className={`mt-2 text-sm font-medium ${styles.iconColor} hover:underline`}
                      >
                        {insight.action} &rarr;
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Tips Section */}
        <Card className="border border-border bg-card shadow-sm">
          <CardContent className="p-6">
            <h3 className="mb-4 font-semibold text-foreground">
              Tips for Managing Your Medical Bills
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">
                  Always request an itemized bill to verify all charges are
                  accurate
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">
                  Check your Explanation of Benefits (EOB) against your bill for
                  discrepancies
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">
                  Ask about payment plans before the bill goes to collections
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">
                  Negotiate with providers - many offer discounts for prompt
                  payment
                </p>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="flex justify-end">
          <Button asChild size="lg" className="gap-2">
            <Link href="/payments">
              View Payment Options
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  )
}

function SummaryPill({
  count,
  label,
  color,
  bgColor,
}: {
  count: number
  label: string
  color: string
  bgColor: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 shadow-sm">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${bgColor}`}
      >
        <span className={`text-lg font-bold ${color}`}>{count}</span>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  )
}
