"use client"

import { motion } from "framer-motion"
import { Calculator, FileText, Info, Percent, TrendingUp } from "lucide-react"
import { useState } from "react"

interface TaxCalculation {
  grossIncome: number
  deductions: number
  taxableIncome: number
  tax: number
  cess: number
  totalTax: number
  netIncome: number
}

const taxSlabs = [
  { min: 0, max: 250000, rate: 0, description: "No tax" },
  { min: 250001, max: 500000, rate: 5, description: "5% on income above ₹2.5L" },
  { min: 500001, max: 1000000, rate: 20, description: "20% on income above ₹5L" },
  { min: 1000001, max: Infinity, rate: 30, description: "30% on income above ₹10L" }
]

const commonDeductions = [
  { name: "Standard Deduction", amount: 50000, description: "Fixed deduction for salaried individuals" },
  { name: "HRA", amount: 0, description: "House Rent Allowance (calculated separately)" },
  { name: "LTA", amount: 0, description: "Leave Travel Allowance" },
  { name: "Medical Insurance", amount: 0, description: "Health insurance premium (max ₹25,000)" },
  { name: "PF Contribution", amount: 0, description: "Employee Provident Fund contribution" },
  { name: "NPS", amount: 0, description: "National Pension System contribution" },
  { name: "ELSS", amount: 0, description: "Equity Linked Saving Scheme (max ₹1.5L)" },
  { name: "PPF", amount: 0, description: "Public Provident Fund (max ₹1.5L)" },
  { name: "NSC", amount: 0, description: "National Savings Certificate" },
  { name: "Tax Saving FD", amount: 0, description: "Tax saving fixed deposit (max ₹1.5L)" }
]

export default function TaxInfoPage() {
  const [taxCalc, setTaxCalc] = useState<TaxCalculation>({
    grossIncome: 0,
    deductions: 0,
    taxableIncome: 0,
    tax: 0,
    cess: 0,
    totalTax: 0,
    netIncome: 0
  })

  const [inputIncome, setInputIncome] = useState("")
  const [deductionInputs, setDeductionInputs] = useState<{ [key: string]: number }>({})

  const calculateTax = (grossIncome: number, deductions: number) => {
    const taxableIncome = Math.max(0, grossIncome - deductions)
    
    let tax = 0
    let remainingIncome = taxableIncome

    for (const slab of taxSlabs) {
      if (remainingIncome <= 0) break
      
      const slabIncome = Math.min(remainingIncome, slab.max - slab.min + 1)
      if (slabIncome > 0) {
        tax += (slabIncome * slab.rate) / 100
        remainingIncome -= slabIncome
      }
    }

    const cess = tax * 0.04 // 4% cess
    const totalTax = tax + cess
    const netIncome = grossIncome - totalTax

    setTaxCalc({
      grossIncome,
      deductions,
      taxableIncome,
      tax,
      cess,
      totalTax,
      netIncome
    })
  }

  const handleCalculate = () => {
    const grossIncome = parseFloat(inputIncome)
    const totalDeductions = Object.values(deductionInputs).reduce((sum, value) => sum + (value || 0), 0)
    
    if (grossIncome > 0) {
      calculateTax(grossIncome, totalDeductions)
    }
  }

  const updateDeduction = (name: string, value: string) => {
    setDeductionInputs(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }))
  }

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
            Tax Calculator & Information
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Calculate your income tax accurately and understand how different factors affect your tax liability.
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
            {/* Income Input */}
            <div className="bg-card p-6 rounded-xl border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <Calculator className="w-6 h-6 mr-2 text-primary" />
                Calculate Your Tax
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Gross Annual Income (₹)
                  </label>
                  <input
                    type="number"
                    value={inputIncome}
                    onChange={(e) => setInputIncome(e.target.value)}
                    placeholder="Enter your gross income"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Deductions */}
            <div className="bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary" />
                Deductions (₹)
              </h3>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {commonDeductions.map((deduction) => (
                  <div key={deduction.name} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-foreground">
                        {deduction.name}
                      </label>
                      <span className="text-xs text-muted-foreground">
                        {deduction.description}
                      </span>
                    </div>
                    <input
                      type="number"
                      value={deductionInputs[deduction.name] || ""}
                      onChange={(e) => updateDeduction(deduction.name, e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm"
                    />
                  </div>
                ))}
              </div>
              
              <button
                onClick={handleCalculate}
                className="w-full mt-4 bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Calculate Tax
              </button>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {taxCalc.grossIncome > 0 && (
              <>
                {/* Tax Summary */}
                <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6 rounded-xl">
                  <h3 className="text-lg font-semibold mb-4">Tax Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Gross Income:</span>
                      <span>₹{taxCalc.grossIncome.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Deductions:</span>
                      <span>₹{taxCalc.deductions.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxable Income:</span>
                      <span>₹{taxCalc.taxableIncome.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold border-t border-primary-foreground/20 pt-2">
                      <span>Total Tax:</span>
                      <span>₹{taxCalc.totalTax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Net Income:</span>
                      <span>₹{taxCalc.netIncome.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Tax Breakdown */}
                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Percent className="w-5 h-5 mr-2 text-primary" />
                    Tax Breakdown
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Income Tax:</span>
                      <span>₹{taxCalc.tax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cess (4%):</span>
                      <span>₹{taxCalc.cess.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold border-t border-border pt-2">
                      <span>Total Tax:</span>
                      <span>₹{taxCalc.totalTax.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Effective Tax Rate */}
                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                    Tax Efficiency
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {((taxCalc.totalTax / taxCalc.grossIncome) * 100).toFixed(2)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Effective Tax Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">
                        {((taxCalc.netIncome / taxCalc.grossIncome) * 100).toFixed(2)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Take-home %</div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {taxCalc.grossIncome === 0 && (
              <div className="bg-card p-6 rounded-xl border border-border text-center">
                <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Ready to Calculate?
                </h3>
                <p className="text-muted-foreground">
                  Enter your income and deductions to see your tax calculation.
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Tax Slabs Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-card p-6 rounded-xl border border-border">
            <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center">
              <Info className="w-6 h-6 mr-2 text-primary" />
              Current Tax Slabs (FY 2024-25)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Income Range</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Tax Rate</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {taxSlabs.map((slab, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-3 px-4 text-foreground">
                        {slab.min === 0 ? "₹0" : `₹${slab.min.toLocaleString('en-IN')}`} - 
                        {slab.max === Infinity ? "∞" : `₹${slab.max.toLocaleString('en-IN')}`}
                      </td>
                      <td className="py-3 px-4 text-foreground font-semibold">
                        {slab.rate}%
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {slab.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
