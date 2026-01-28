"use client"

import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockBillData, categoryColors } from "@/lib/mock-data"
import {
  Building2,
  Calendar,
  DollarSign,
  ArrowRight,
  FileText,
} from "lucide-react"
import Link from "next/link"

export default function BreakdownPage() {
  const { provider, bill, lineItems } = mockBillData

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Your Medical Bill Breakdown
          </h1>
          <p className="mt-2 text-muted-foreground">
            Here's a detailed view of your charges and what you owe.
          </p>
        </div>

        {/* Provider Info Card */}
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Building2 className="h-5 w-5 text-primary" />
              Provider Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-semibold text-foreground">{provider.name}</p>
                <p className="text-sm text-muted-foreground">
                  {provider.address}
                </p>
                <p className="text-sm text-muted-foreground">{provider.city}</p>
                <p className="text-sm text-muted-foreground">{provider.phone}</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Bill Date:
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {bill.date}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Account:
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {mockBillData.patient.accountNumber}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Total Billed"
            amount={bill.totalBilled}
            variant="neutral"
          />
          <SummaryCard
            label="Insurance Covered"
            amount={bill.insuranceCovered}
            variant="positive"
          />
          <SummaryCard
            label="Your Responsibility"
            amount={bill.patientResponsibility}
            variant="highlight"
          />
        </div>

        {/* Itemized Charges */}
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <DollarSign className="h-5 w-5 text-primary" />
              Itemized Charges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Service
                    </th>
                    <th className="hidden pb-3 text-left text-sm font-medium text-muted-foreground sm:table-cell">
                      Code
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Category
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Cost
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {lineItems.map((item) => (
                    <tr key={item.id} className="group">
                      <td className="py-4">
                        <p className="font-medium text-foreground">
                          {item.service}
                        </p>
                        <p className="text-sm text-muted-foreground sm:hidden">
                          Code: {item.code}
                        </p>
                      </td>
                      <td className="hidden py-4 text-sm text-muted-foreground sm:table-cell">
                        {item.code}
                      </td>
                      <td className="py-4">
                        <Badge
                          variant="secondary"
                          className={categoryColors[item.category]}
                        >
                          {item.category}
                        </Badge>
                      </td>
                      <td className="py-4 text-right font-medium text-foreground">
                        ${item.cost.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-border">
                    <td
                      colSpan={3}
                      className="pt-4 text-right font-semibold text-foreground"
                    >
                      Total Billed:
                    </td>
                    <td className="pt-4 text-right text-lg font-bold text-foreground">
                      $
                      {bill.totalBilled.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="flex justify-end">
          <Button asChild size="lg" className="gap-2">
            <Link href="/insights">
              View Insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  )
}

function SummaryCard({
  label,
  amount,
  variant,
}: {
  label: string
  amount: number
  variant: "neutral" | "positive" | "highlight"
}) {
  return (
    <Card
      className={`border shadow-sm ${
        variant === "highlight"
          ? "border-primary bg-primary/5"
          : "border-border bg-card"
      }`}
    >
      <CardContent className="p-6">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p
          className={`mt-2 text-2xl font-bold ${
            variant === "positive"
              ? "text-chart-5"
              : variant === "highlight"
                ? "text-primary"
                : "text-foreground"
          }`}
        >
          ${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </CardContent>
    </Card>
  )
}
