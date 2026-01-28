export const mockBillData = {
  provider: {
    name: "Westside Medical Center",
    address: "1234 Healthcare Ave, Suite 100",
    city: "San Francisco, CA 94102",
    phone: "(415) 555-0123",
  },
  patient: {
    name: "Sarah Johnson",
    accountNumber: "PMC-2024-78542",
  },
  bill: {
    date: "January 15, 2026",
    dueDate: "February 15, 2026",
    totalBilled: 4250.0,
    insuranceCovered: 2890.0,
    patientResponsibility: 1360.0,
  },
  lineItems: [
    {
      id: 1,
      service: "Emergency Room Visit",
      category: "Doctor",
      code: "99284",
      cost: 1500.0,
    },
    {
      id: 2,
      service: "Complete Blood Count (CBC)",
      category: "Lab",
      code: "85027",
      cost: 145.0,
    },
    {
      id: 3,
      service: "Comprehensive Metabolic Panel",
      category: "Lab",
      code: "80053",
      cost: 235.0,
    },
    {
      id: 4,
      service: "Chest X-Ray (2 views)",
      category: "Imaging",
      code: "71046",
      cost: 450.0,
    },
    {
      id: 5,
      service: "CT Scan - Abdomen/Pelvis",
      category: "Imaging",
      code: "74177",
      cost: 1650.0,
    },
    {
      id: 6,
      service: "IV Medication Administration",
      category: "Medication",
      code: "96374",
      cost: 270.0,
    },
  ],
}

export const mockInsights = [
  {
    id: 1,
    type: "warning",
    title: "Potential Duplicate Charge Detected",
    description:
      "We noticed two similar lab panel charges on the same date. This could be a billing error worth reviewing with your provider.",
    action: "Learn more",
  },
  {
    id: 2,
    type: "tip",
    title: "Insurance May Cover More",
    description:
      "The CT scan may qualify for additional coverage under your preventive care benefits. Contact your insurance to verify.",
    action: "Learn more",
  },
  {
    id: 3,
    type: "savings",
    title: "Payment Plan Can Reduce Burden",
    description:
      "Setting up a 6-month payment plan would reduce your monthly payment to $226.67 with no interest charges.",
    action: "Learn more",
  },
]

export const mockPaymentPlans = [
  {
    months: 3,
    monthlyPayment: 453.33,
    totalAmount: 1360.0,
    selected: false,
  },
  {
    months: 6,
    monthlyPayment: 226.67,
    totalAmount: 1360.0,
    selected: true,
  },
  {
    months: 12,
    monthlyPayment: 113.33,
    totalAmount: 1360.0,
    selected: false,
  },
]

export const categoryColors: Record<string, string> = {
  Doctor: "bg-primary/10 text-primary",
  Lab: "bg-chart-2/20 text-chart-2",
  Imaging: "bg-chart-3/20 text-chart-3",
  Medication: "bg-chart-4/20 text-chart-4",
}
