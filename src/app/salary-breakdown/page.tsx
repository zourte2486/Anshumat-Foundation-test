"use client"

import { motion } from "framer-motion"
import { Calculator, Info, PieChart, TrendingUp } from "lucide-react"
import { useState } from "react"

interface SalaryBreakdown {
  grossSalary: number
  basicSalary: number
  hra: number
  allowances: number
  providentFund: number
  professionalTax: number
  incomeTax: number
  netSalary: number
}

export default function SalaryBreakdownPage() {
  const [salary, setSalary] = useState<SalaryBreakdown>({
    grossSalary: 0,
    basicSalary: 0,
    hra: 0,
    allowances: 0,
    providentFund: 0,
    professionalTax: 0,
    incomeTax: 0,
    netSalary: 0
  })

  const [inputSalary, setInputSalary] = useState("")

  const calculateSalary = (grossSalary: number) => {
    // Basic salary is typically 40-50% of gross salary
    const basicSalary = grossSalary * 0.45
    
    // HRA is typically 40-50% of basic salary
    const hra = basicSalary * 0.4
    
    // Other allowances
    const allowances = grossSalary - basicSalary - hra
    
    // Provident Fund (12% of basic salary)
    const providentFund = basicSalary * 0.12
    
    // Professional Tax (varies by state, using average)
    const professionalTax = 200
    
    // Income Tax calculation (simplified)
    let incomeTax = 0
    const taxableIncome = grossSalary - providentFund - hra
    if (taxableIncome > 1000000) {
      incomeTax = (taxableIncome - 1000000) * 0.3 + 125000
    } else if (taxableIncome > 500000) {
      incomeTax = (taxableIncome - 500000) * 0.2 + 12500
    } else if (taxableIncome > 250000) {
      incomeTax = (taxableIncome - 250000) * 0.05
    }
    
    const netSalary = grossSalary - providentFund - professionalTax - incomeTax

    setSalary({
      grossSalary,
      basicSalary,
      hra,
      allowances,
      providentFund,
      professionalTax,
      incomeTax,
      netSalary
    })
  }

  const handleCalculate = () => {
    const grossSalary = parseFloat(inputSalary)
    if (grossSalary > 0) {
      calculateSalary(grossSalary)
    }
  }

  const breakdownItems = [
    { label: "Basic Salary", value: salary.basicSalary, color: "bg-blue-500" },
    { label: "HRA", value: salary.hra, color: "bg-green-500" },
    { label: "Allowances", value: salary.allowances, color: "bg-yellow-500" },
    { label: "Provident Fund", value: -salary.providentFund, color: "bg-red-500" },
    { label: "Professional Tax", value: -salary.professionalTax, color: "bg-orange-500" },
    { label: "Income Tax", value: -salary.incomeTax, color: "bg-purple-500" }
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Salary Breakdown Calculator
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understand every component of your salary with detailed breakdowns and explanations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-card p-6 rounded-xl border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <Calculator className="w-6 h-6 mr-2 text-primary" />
                Calculate Your Salary
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Gross Annual Salary (₹)
                  </label>
                  <input
                    type="number"
                    value={inputSalary}
                    onChange={(e) => setInputSalary(e.target.value)}
                    placeholder="Enter your gross salary"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                  />
                </div>
                
                <button
                  onClick={handleCalculate}
                  className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Calculate Breakdown
                </button>
              </div>
            </div>

            {/* Information Card */}
            <div className="bg-muted/50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <Info className="w-5 h-5 mr-2 text-primary" />
                How It Works
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Basic salary is typically 40-50% of gross salary</li>
                <li>• HRA is usually 40-50% of basic salary</li>
                <li>• Provident Fund is 12% of basic salary</li>
                <li>• Professional Tax varies by state (₹200 average)</li>
                <li>• Income Tax follows current tax slabs</li>
              </ul>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {salary.grossSalary > 0 && (
              <>
                {/* Net Salary Card */}
                <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6 rounded-xl">
                  <h3 className="text-lg font-semibold mb-2">Net Take-Home Salary</h3>
                  <div className="text-3xl font-bold">
                    ₹{salary.netSalary.toLocaleString('en-IN')}
                  </div>
                  <div className="text-sm opacity-90 mt-1">
                    Monthly: ₹{(salary.netSalary / 12).toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Breakdown Chart */}
                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-primary" />
                    Salary Breakdown
                  </h3>
                  
                  <div className="space-y-3">
                    {breakdownItems.map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                          <span className="text-foreground">{item.label}</span>
                        </div>
                        <span className={`font-semibold ${item.value < 0 ? 'text-red-500' : 'text-green-500'}`}>
                          {item.value < 0 ? '-' : ''}₹{Math.abs(item.value).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card p-4 rounded-lg border border-border text-center">
                    <div className="text-2xl font-bold text-primary">
                      {((salary.netSalary / salary.grossSalary) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Take-home %</div>
                  </div>
                  <div className="bg-card p-4 rounded-lg border border-border text-center">
                    <div className="text-2xl font-bold text-red-500">
                      {(((salary.grossSalary - salary.netSalary) / salary.grossSalary) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Deductions %</div>
                  </div>
                </div>
              </>
            )}

            {salary.grossSalary === 0 && (
              <div className="bg-card p-6 rounded-xl border border-border text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Ready to Calculate?
                </h3>
                <p className="text-muted-foreground">
                  Enter your gross salary to see a detailed breakdown of your take-home pay.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
