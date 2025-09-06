"use client"

import { useState } from "react"
import { Home } from "lucide-react"

export default function EMICalculator() {
  const [principal, setPrincipal] = useState("")
  const [rate, setRate] = useState("")
  const [tenure, setTenure] = useState("")
  const [result, setResult] = useState<{
    emi: number
    totalPayment: number
    totalInterest: number
  } | null>(null)

  const calculateEMI = () => {
    const p = parseFloat(principal)
    const r = parseFloat(rate) / 12 / 100
    const n = parseFloat(tenure) * 12

    if (p > 0 && r > 0 && n > 0) {
      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
      const totalPayment = emi * n
      const totalInterest = totalPayment - p

      setResult({
        emi: emi,
        totalPayment: totalPayment,
        totalInterest: totalInterest
      })
    }
  }

  return (
    <div className="bg-card p-6 rounded-xl border border-border">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <Home className="w-5 h-5 mr-2 text-primary" />
        EMI Calculator
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="Enter loan amount"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Interest Rate (% p.a.)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter interest rate"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Loan Tenure (Years)
            </label>
            <input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure in years"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <button
            onClick={calculateEMI}
            className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Calculate EMI
          </button>
        </div>
        
        {result && (
          <div className="space-y-4">
            <div className="bg-primary/10 p-4 rounded-lg">
              <div className="text-2xl font-bold text-primary">
                ₹{result.emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
              <div className="text-sm text-muted-foreground">Monthly EMI</div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-foreground">Total Payment:</span>
                <span className="font-semibold">₹{result.totalPayment.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground">Total Interest:</span>
                <span className="font-semibold text-red-500">₹{result.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
