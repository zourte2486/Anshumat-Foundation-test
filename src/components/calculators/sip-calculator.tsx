"use client"

import { useState } from "react"
import { TrendingUp } from "lucide-react"

export default function SIPCalculator() {
  const [monthlyAmount, setMonthlyAmount] = useState("")
  const [rate, setRate] = useState("")
  const [tenure, setTenure] = useState("")
  const [result, setResult] = useState<{
    totalInvestment: number
    totalReturns: number
    finalValue: number
  } | null>(null)

  const calculateSIP = () => {
    const p = parseFloat(monthlyAmount)
    const r = parseFloat(rate) / 12 / 100
    const n = parseFloat(tenure) * 12

    if (p > 0 && r > 0 && n > 0) {
      const totalInvestment = p * n
      const finalValue = p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
      const totalReturns = finalValue - totalInvestment

      setResult({
        totalInvestment: totalInvestment,
        totalReturns: totalReturns,
        finalValue: finalValue
      })
    }
  }

  return (
    <div className="bg-card p-6 rounded-xl border border-border">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <TrendingUp className="w-5 h-5 mr-2 text-primary" />
        SIP Calculator
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Monthly SIP Amount (₹)
            </label>
            <input
              type="number"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(e.target.value)}
              placeholder="Enter monthly SIP amount"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Expected Return (% p.a.)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter expected return"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Investment Period (Years)
            </label>
            <input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter investment period"
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            />
          </div>
          
          <button
            onClick={calculateSIP}
            className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Calculate SIP
          </button>
        </div>
        
        {result && (
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                ₹{result.finalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
              <div className="text-sm text-muted-foreground">Maturity Value</div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-foreground">Total Investment:</span>
                <span className="font-semibold">₹{result.totalInvestment.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground">Total Returns:</span>
                <span className="font-semibold text-green-500">₹{result.totalReturns.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
