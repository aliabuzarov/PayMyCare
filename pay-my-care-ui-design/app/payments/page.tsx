"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockBillData, mockPaymentPlans } from "@/lib/mock-data"
import { CreditCard, Calendar, Check, Bell, Info, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function PaymentsPage() {
  const [selectedPlan, setSelectedPlan] = useState(
    mockPaymentPlans.findIndex((p) => p.selected)
  )
  const [reminderSet, setReminderSet] = useState(false)

  const currentPlan = mockPaymentPlans[selectedPlan]

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Suggested Payment Plan
            </h1>
          </div>
          <p className="mt-2 text-muted-foreground">
            Choose a payment plan that works for your budget.
          </p>
        </div>

        {/* Amount Owed Card */}
        <Card className="border-2 border-primary bg-primary/5 shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Amount Owed
                </p>
                <p className="mt-1 text-4xl font-bold text-primary">
                  $
                  {mockBillData.bill.patientResponsibility.toLocaleString(
                    "en-US",
                    { minimumFractionDigits: 2 }
                  )}
                </p>
              </div>
              <div className="mt-4 sm:mt-0">
                <p className="text-sm text-muted-foreground">Due by</p>
                <p className="font-semibold text-foreground">
                  {mockBillData.bill.dueDate}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Plan Options */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Select Your Plan
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {mockPaymentPlans.map((plan, index) => (
              <button
                key={plan.months}
                type="button"
                onClick={() => setSelectedPlan(index)}
                className={cn(
                  "relative rounded-xl border-2 p-6 text-left transition-all",
                  selectedPlan === index
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
                )}
              >
                {selectedPlan === index && (
                  <div className="absolute -top-3 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span className="text-lg font-semibold text-foreground">
                      {plan.months} Months
                    </span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">
                      $
                      {plan.monthlyPayment.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">per month</p>
                  </div>
                  {plan.months === 6 && (
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Recommended
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Plan Summary */}
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Your Selected Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">Plan Duration</span>
                <span className="font-semibold text-foreground">
                  {currentPlan.months} months
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">Monthly Payment</span>
                <span className="font-semibold text-foreground">
                  $
                  {currentPlan.monthlyPayment.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="font-semibold text-foreground">
                  $
                  {currentPlan.totalAmount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Interest</span>
                <span className="font-semibold text-chart-5">0% APR</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="space-y-4">
          <Button
            size="lg"
            className="w-full gap-2 text-base sm:w-auto"
            onClick={() => setReminderSet(true)}
            disabled={reminderSet}
          >
            {reminderSet ? (
              <>
                <Check className="h-4 w-4" />
                Reminder Set
              </>
            ) : (
              <>
                <Bell className="h-4 w-4" />
                Set Up Reminder
              </>
            )}
          </Button>

          {reminderSet && (
            <p className="flex items-center gap-2 text-sm text-chart-5">
              <Check className="h-4 w-4" />
              {"We'll remind you before each payment is due."}
            </p>
          )}
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/50 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Payments are simulated for demo purposes. No actual payment will be
            processed. This is a demonstration of what a payment plan interface
            could look like.
          </p>
        </div>

        {/* Back Link */}
        <div className="flex justify-start pt-4">
          <Button variant="ghost" asChild className="gap-2">
            <Link href="/breakdown">
              <ArrowLeft className="h-4 w-4" />
              Back to Bill Breakdown
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
