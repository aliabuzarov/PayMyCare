# PayMyCare 💊💰

**Understand your medical bills. Pay with confidence.**

PayMyCare is a Next.js web application that helps patients navigate confusing medical bills by providing clear breakdowns, smart insights, and flexible payment plans. Upload a medical bill and get an instant analysis with itemized charges, insurance coverage details, and personalized payment options.

---

## 🌟 Features

- **📄 Bill Upload & Analysis**: Upload PDF or image medical bills for automated analysis
- **🔍 Detailed Breakdown**: View itemized charges organized by category (Doctor, Lab, Imaging, Medication)
- **💡 Smart Insights**: Identify billing anomalies, insurance coverage opportunities, and potential savings
- **💳 Payment Plans**: Get flexible payment options (3, 6, or 12 months) with 0% APR
- **🔔 Payment Reminders**: Set up reminders for upcoming payment due dates
- **📱 Responsive Design**: Mobile-first interface accessible on any device
- **🌓 Dark Mode**: Full dark mode support for comfortable viewing

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or use pnpm/yarn)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aliabuzarov/PayMyCare.git
   cd PayMyCare
   ```

2. **Navigate to the application directory**
   ```bash
   cd pay-my-care-ui-design
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

---

## 📁 Project Structure

```
PayMyCare/
├── pay-my-care-ui-design/        # Main Next.js application
│   ├── app/                      # Next.js App Router pages
│   │   ├── api/                  # API routes
│   │   │   ├── upload-bill/      # Bill upload endpoint
│   │   │   └── bill/1/           # Bill data endpoints
│   │   ├── page.tsx              # Home (Upload) page
│   │   ├── breakdown/            # Bill breakdown page
│   │   ├── insights/             # Smart insights page
│   │   ├── payments/             # Payment plans page
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/               # React components
│   │   ├── ui/                   # shadcn/ui components (50+)
│   │   ├── app-shell.tsx         # Layout wrapper
│   │   ├── navigation.tsx        # Navigation header
│   │   └── theme-provider.tsx    # Theme configuration
│   ├── lib/                      # Utility functions & mock data
│   │   ├── mock-data.ts          # Sample bill data
│   │   ├── mock-store.ts         # In-memory storage
│   │   ├── ai.ts                 # Mock AI analyzer
│   │   └── utils.ts              # Helper functions
│   ├── hooks/                    # Custom React hooks
│   ├── styles/                   # Custom stylesheets
│   ├── public/                   # Static assets
│   └── package.json              # Dependencies & scripts
├── README.md                     # This file
├── package-lock.json             # Lock file
└── .gitignore                    # Git ignore rules
```

---

## 🛠️ Technology Stack

### Core Framework
- **[Next.js 16.0.10](https://nextjs.org/)** - React framework with App Router
- **[React 19.2.0](https://react.dev/)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type safety

### UI & Styling
- **[Tailwind CSS 4.1.9](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable component library
- **[Lucide React](https://lucide.dev/)** - Icon library

### Form Handling & Validation
- **[React Hook Form 7.60.0](https://react-hook-form.com/)** - Form state management
- **[Zod 3.25.76](https://zod.dev/)** - Schema validation

### Data Visualization
- **[Recharts 2.15.4](https://recharts.org/)** - Charting library

### Additional Libraries
- **[date-fns 4.1.0](https://date-fns.org/)** - Date manipulation
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications
- **[Vercel Analytics](https://vercel.com/analytics)** - Analytics integration

---

## 📖 Usage Guide

### 1. Upload a Medical Bill

1. Navigate to the home page
2. Drag and drop a medical bill (PDF or image) or click to browse files
3. Click **"Analyze My Bill"** to process the document
4. The system will analyze the bill and redirect you to the breakdown page

### 2. View Bill Breakdown

The breakdown page displays:
- **Provider Information**: Medical facility name, patient details, bill date
- **Itemized Charges**: All services with categories, descriptions, and costs
- **Cost Summary**: Total billed, insurance coverage, patient responsibility
- **Quick Actions**: Navigation to insights and payment plans

### 3. Review Smart Insights

The insights page identifies:
- **⚠️ Warnings**: Potential duplicate charges or billing errors
- **💡 Tips**: Insurance coverage optimization opportunities
- **💰 Savings**: Potential cost reductions and payment strategies

### 4. Choose a Payment Plan

The payment plans page offers:
- **Multiple Options**: 3, 6, or 12-month plans
- **0% APR**: No interest charges
- **Monthly Breakdown**: Clear payment schedules
- **Payment Reminders**: Optional reminder setup

---

## 🔌 API Reference

### Upload Bill

**Endpoint:** `POST /api/upload-bill`

**Request:**
```typescript
Content-Type: multipart/form-data

{
  file: File // PDF or image file
}
```

**Response:**
```json
{
  "billId": "1",
  "fileName": "medical-bill.pdf"
}
```

### Get Bill Breakdown

**Endpoint:** `GET /api/bill/1`

**Response:**
```json
{
  "id": "1",
  "provider": "Westside Medical Center",
  "patient": "Sarah Johnson",
  "accountNumber": "PMC-2024-78542",
  "billDate": "2024-03-15",
  "dueDate": "2024-04-15",
  "lineItems": [
    {
      "id": "1",
      "service": "Emergency Room Visit",
      "category": "Doctor",
      "amount": 1500,
      "insuranceCovered": 1050,
      "patientResponsibility": 450
    }
  ],
  "totalBilled": 4250,
  "insuranceCovered": 2890,
  "patientResponsibility": 1360
}
```

### Get Bill Insights

**Endpoint:** `GET /api/bill/1/insights`

**Response:**
```json
{
  "insights": [
    {
      "type": "warning",
      "title": "Potential Duplicate Charge",
      "description": "Two similar lab tests were charged..."
    }
  ]
}
```

### Get Payment Plan

**Endpoint:** `GET /api/bill/1/payment-plan`

**Response:**
```json
{
  "billId": "1",
  "totalAmount": 1360,
  "plans": [
    {
      "months": 3,
      "monthlyPayment": 453.33,
      "totalPayment": 1360,
      "interestRate": 0
    }
  ]
}
```

---

## 🧩 Component Architecture

### Layout Components

- **`AppShell`**: Wraps all pages with consistent navigation and layout
- **`Navigation`**: Sticky header with route links and responsive menu

### Page Components

- **`UploadPage`** (`app/page.tsx`): File upload with drag-and-drop
- **`BreakdownPage`** (`app/breakdown/page.tsx`): Itemized bill display
- **`InsightsPage`** (`app/insights/page.tsx`): Analysis and recommendations
- **`PaymentsPage`** (`app/payments/page.tsx`): Payment plan selection

### UI Components (50+)

Located in `components/ui/`, includes:
- **Forms**: Button, Input, Select, Checkbox, Radio, Switch
- **Display**: Card, Badge, Avatar, Alert, Progress
- **Overlays**: Dialog, Popover, Tooltip, Sheet
- **Navigation**: Tabs, Accordion, Breadcrumb
- **Tables**: Table, DataTable
- **Charts**: Integration with Recharts

---

## 🛡️ Demo Mode

⚠️ **Important**: This application currently operates in **demo mode** with mock data.

- All API endpoints return simulated data from `lib/mock-data.ts`
- File uploads are processed but not actually analyzed
- Bill ID is hardcoded to `1` for demo purposes
- AI analysis is deterministic (not real machine learning)

To integrate with real data, you would need to:
1. Replace mock API routes with actual backend integration
2. Implement real OCR/AI for bill analysis
3. Connect to a database for persistent storage
4. Add authentication and user management
5. Integrate with payment processing services

---

## 🏗️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

### Building for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

3. **Deploy** to your preferred platform (Vercel, Netlify, AWS, etc.)

### Environment Variables

Create a `.env.local` file in the `pay-my-care-ui-design` directory:

```env
# Add your environment variables here
# Example:
# NEXT_PUBLIC_API_URL=https://api.example.com
# NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Set the root directory to `pay-my-care-ui-design`
4. Deploy with one click

### Deploy to Other Platforms

For Netlify, AWS Amplify, or custom hosting:
1. Build the application: `npm run build`
2. The output will be in `.next/` directory
3. Follow your platform's Next.js deployment guide

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Commit your changes**
   ```bash
   git commit -m "Add your feature description"
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Use TypeScript for type safety
- Write meaningful commit messages
- Test your changes before submitting
- Update documentation as needed

---

## 📝 License

This project is provided as-is for educational and demonstration purposes.

---

## 🙋 Support

For questions or issues:
- Open an issue on GitHub
- Contact the repository owner

---

## 🎯 Roadmap

Future enhancements could include:
- [ ] Real OCR and AI-powered bill analysis
- [ ] User authentication and accounts
- [ ] Bill history and tracking
- [ ] Real payment processing integration
- [ ] Insurance provider API integration
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Bill comparison features
- [ ] Healthcare provider database

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ for better healthcare transparency**
