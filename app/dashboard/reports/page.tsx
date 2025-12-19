"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, Calendar } from "lucide-react"
import { useState } from "react"

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedYear, setSelectedYear] = useState("2025")

  const reports = [
    {
      name: "Income Statement",
      description: "Complete breakdown of income and expenses",
      icon: FileText,
    },
    {
      name: "Budget Performance",
      description: "Analysis of budget vs actual spending",
      icon: FileText,
    },
    {
      name: "Net Worth Statement",
      description: "Assets, liabilities, and net worth overview",
      icon: FileText,
    },
    {
      name: "Investment Portfolio",
      description: "Complete investment holdings and performance",
      icon: FileText,
    },
    {
      name: "Debt Summary",
      description: "Outstanding debts and payment schedule",
      icon: FileText,
    },
    {
      name: "Tax Summary",
      description: "Year-end tax information and deductions",
      icon: FileText,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-muted-foreground">Generate and export financial reports</p>
      </div>

      {/* Report Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Report Configuration</CardTitle>
          <CardDescription>Select period and format for your reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <div className="grid gap-4 md:grid-cols-2">
        {reports.map((report, index) => {
          const Icon = report.icon
          return (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{report.name}</CardTitle>
                      <CardDescription>{report.description}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Download className="w-4 h-4" />
                    Excel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Generate comprehensive financial reports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full gap-2">
            <Download className="w-4 h-4" />
            Generate Complete Financial Report
          </Button>
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <FileText className="w-4 h-4" />
            Schedule Automated Reports
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
