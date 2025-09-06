"use client"

import { motion } from "framer-motion"
import { Calculator, DollarSign, Home, PieChart, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Suspense, lazy } from "react"
import { SkeletonCard } from "@/components/loading"

// Lazy load heavy calculator components
const EMICalculator = lazy(() => import("@/components/calculators/emi-calculator"))
const SIPCalculator = lazy(() => import("@/components/calculators/sip-calculator"))

const calculators = [
  {
    title: "EMI Calculator",
    icon: Home,
    description: "Calculate your home loan, car loan, or personal loan EMIs",
    href: "/calculators/emi",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20"
  },
  {
    title: "SIP Calculator",
    icon: TrendingUp,
    description: "Calculate returns on your Systematic Investment Plans",
    href: "/calculators/sip",
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20"
  },
  {
    title: "FD Calculator",
    icon: DollarSign,
    description: "Calculate returns on Fixed Deposits and recurring deposits",
    href: "/calculators/fd",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20"
  },
  {
    title: "Retirement Calculator",
    icon: PieChart,
    description: "Plan your retirement corpus and monthly investments",
    href: "/calculators/retirement",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-900/20"
  }
]

// Calculator components are now lazy-loaded from separate files

export default function CalculatorsPage() {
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
            Financial Calculators
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Make informed financial decisions with our comprehensive suite of calculators 
            designed to help you plan your investments and loans.
          </p>
        </motion.div>

        {/* Calculator Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {calculators.map((calculator, index) => (
            <motion.div
              key={calculator.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link href={calculator.href}>
                <div className={`p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 h-full ${calculator.bgColor}`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <calculator.icon className={`w-6 h-6 ${calculator.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {calculator.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground">
                    {calculator.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Live Calculators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Try Our Calculators
            </h2>
            <p className="text-muted-foreground">
              Calculate your financial goals with our interactive tools
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Suspense fallback={<SkeletonCard />}>
              <EMICalculator />
            </Suspense>
            <Suspense fallback={<SkeletonCard />}>
              <SIPCalculator />
            </Suspense>
          </div>
        </motion.div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-xl border border-primary/20">
            <h2 className="text-2xl font-semibold text-foreground mb-4 text-center">
              Need More Help?
            </h2>
            <p className="text-muted-foreground text-center mb-6 max-w-2xl mx-auto">
              Explore our comprehensive financial education resources to make better 
              investment and loan decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/financial-education"
                className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Learn More
              </Link>
              <Link
                href="/salary-breakdown"
                className="inline-flex items-center px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
              >
                <DollarSign className="w-5 h-5 mr-2" />
                Salary Breakdown
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
