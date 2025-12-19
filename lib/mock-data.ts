export interface Transaction {
  id: string
  date: string
  description: string
  amount: number
  type: "income" | "expense"
  category: string
  merchant?: string
  notes?: string
}

export interface Budget {
  category: string
  limit: number
  spent: number
  period: "monthly" | "weekly" | "yearly"
}

export interface Goal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: string
  category: string
}

export interface Investment {
  id: string
  name: string
  type: string
  quantity: number
  purchasePrice: number
  currentPrice: number
  totalValue: number
}

export interface Debt {
  id: string
  name: string
  type: string
  totalAmount: number
  remainingAmount: number
  interestRate: number
  monthlyPayment: number
  payoffDate: string
}

// Mock transaction data
export const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2025-01-15",
    description: "Salary Deposit",
    amount: 250000,
    type: "income",
    category: "Salary",
    merchant: "Employer Corp",
  },
  {
    id: "2",
    date: "2025-01-14",
    description: "Grocery Shopping",
    amount: -15000,
    type: "expense",
    category: "Food & Dining",
    merchant: "ShopRite",
  },
  {
    id: "3",
    date: "2025-01-13",
    description: "Electricity Bill",
    amount: -8500,
    type: "expense",
    category: "Bills & Utilities",
    merchant: "IKEDC",
  },
  {
    id: "4",
    date: "2025-01-12",
    description: "Uber Rides",
    amount: -4200,
    type: "expense",
    category: "Transportation",
    merchant: "Uber",
  },
  {
    id: "5",
    date: "2025-01-11",
    description: "Netflix Subscription",
    amount: -2900,
    type: "expense",
    category: "Entertainment",
    merchant: "Netflix",
  },
  {
    id: "6",
    date: "2025-01-10",
    description: "Freelance Project",
    amount: 45000,
    type: "income",
    category: "Freelance",
    merchant: "Client XYZ",
  },
  {
    id: "7",
    date: "2025-01-09",
    description: "Restaurant Dinner",
    amount: -12500,
    type: "expense",
    category: "Food & Dining",
    merchant: "The Place",
  },
  {
    id: "8",
    date: "2025-01-08",
    description: "Gym Membership",
    amount: -5000,
    type: "expense",
    category: "Health & Fitness",
    merchant: "FitnessFirst",
  },
]

// Mock budget data
export const mockBudgets: Budget[] = [
  { category: "Food & Dining", limit: 50000, spent: 27500, period: "monthly" },
  { category: "Transportation", limit: 30000, spent: 4200, period: "monthly" },
  { category: "Bills & Utilities", limit: 40000, spent: 8500, period: "monthly" },
  { category: "Entertainment", limit: 15000, spent: 2900, period: "monthly" },
  { category: "Health & Fitness", limit: 10000, spent: 5000, period: "monthly" },
  { category: "Shopping", limit: 35000, spent: 0, period: "monthly" },
]

// Mock goal data
export const mockGoals: Goal[] = [
  {
    id: "1",
    name: "Emergency Fund",
    targetAmount: 500000,
    currentAmount: 285000,
    deadline: "2025-12-31",
    category: "Savings",
  },
  {
    id: "2",
    name: "New Laptop",
    targetAmount: 450000,
    currentAmount: 180000,
    deadline: "2025-06-30",
    category: "Technology",
  },
  {
    id: "3",
    name: "Vacation to Dubai",
    targetAmount: 800000,
    currentAmount: 250000,
    deadline: "2025-11-15",
    category: "Travel",
  },
]

// Mock investment data
export const mockInvestments: Investment[] = [
  {
    id: "1",
    name: "AAPL",
    type: "Stock",
    quantity: 10,
    purchasePrice: 150,
    currentPrice: 185,
    totalValue: 1850,
  },
  {
    id: "2",
    name: "Bitcoin",
    type: "Crypto",
    quantity: 0.5,
    purchasePrice: 30000,
    currentPrice: 42000,
    totalValue: 21000,
  },
  {
    id: "3",
    name: "Real Estate Fund",
    type: "REIT",
    quantity: 100,
    purchasePrice: 25,
    currentPrice: 32,
    totalValue: 3200,
  },
]

// Mock debt data
export const mockDebts: Debt[] = [
  {
    id: "1",
    name: "Student Loan",
    type: "Education",
    totalAmount: 2000000,
    remainingAmount: 1450000,
    interestRate: 5.5,
    monthlyPayment: 35000,
    payoffDate: "2028-06-30",
  },
  {
    id: "2",
    name: "Credit Card",
    type: "Credit Card",
    totalAmount: 150000,
    remainingAmount: 85000,
    interestRate: 18.5,
    monthlyPayment: 15000,
    payoffDate: "2025-12-31",
  },
]

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount)
}

export function getRecentTransactions(count = 5): Transaction[] {
  return mockTransactions.slice(0, count)
}

export function getTotalIncome(): number {
  return mockTransactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
}

export function getTotalExpenses(): number {
  return Math.abs(mockTransactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0))
}

export function getNetWorth(): number {
  const cash = getTotalIncome() - getTotalExpenses()
  const investments = mockInvestments.reduce((sum, inv) => sum + inv.totalValue * 400, 0) // Convert USD to NGN
  const debts = mockDebts.reduce((sum, debt) => sum + debt.remainingAmount, 0)
  return cash + investments - debts
}

export function getSpendingByCategory(): { name: string; value: number }[] {
  const categoryTotals: { [key: string]: number } = {}

  mockTransactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const absAmount = Math.abs(t.amount)
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + absAmount
    })

  return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }))
}

export function getMonthlyTrend(): { month: string; income: number; expenses: number }[] {
  return [
    { month: "Aug", income: 280000, expenses: 185000 },
    { month: "Sep", income: 295000, expenses: 210000 },
    { month: "Oct", income: 310000, expenses: 198000 },
    { month: "Nov", income: 275000, expenses: 225000 },
    { month: "Dec", income: 320000, expenses: 240000 },
    { month: "Jan", income: 295000, expenses: 58600 },
  ]
}
