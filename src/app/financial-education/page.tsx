"use client"

import { motion } from "framer-motion"
import { Calculator, DollarSign, GraduationCap, TrendingUp, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const educationCategories = [
  {
    title: "Personal Finance Basics",
    icon: DollarSign,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    articles: [
      {
        title: "Understanding Your Salary Structure",
        description: "Learn about basic salary, HRA, allowances, and deductions",
        readTime: "5 min read",
        level: "Beginner"
      },
      {
        title: "Building an Emergency Fund",
        description: "Why you need 3-6 months of expenses saved up",
        readTime: "7 min read",
        level: "Beginner"
      },
      {
        title: "Budgeting 101: The 50/30/20 Rule",
        description: "A simple framework for managing your money",
        readTime: "6 min read",
        level: "Beginner"
      }
    ]
  },
  {
    title: "Investment Strategies",
    icon: TrendingUp,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    articles: [
      {
        title: "Introduction to Mutual Funds",
        description: "Understanding different types of mutual funds and their benefits",
        readTime: "10 min read",
        level: "Intermediate"
      },
      {
        title: "SIP vs Lump Sum Investment",
        description: "Which investment strategy works better for you?",
        readTime: "8 min read",
        level: "Intermediate"
      },
      {
        title: "Tax-Saving Investments (Section 80C)",
        description: "Maximize your tax savings with smart investments",
        readTime: "12 min read",
        level: "Intermediate"
      }
    ]
  },
  {
    title: "Tax Planning",
    icon: Calculator,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    articles: [
      {
        title: "Income Tax Slabs and Rates",
        description: "Understanding the current tax structure in India",
        readTime: "8 min read",
        level: "Beginner"
      },
      {
        title: "Deductions and Exemptions Guide",
        description: "Maximize your tax savings with proper deductions",
        readTime: "15 min read",
        level: "Intermediate"
      },
      {
        title: "Advanced Tax Planning Strategies",
        description: "Legal ways to optimize your tax liability",
        readTime: "12 min read",
        level: "Advanced"
      }
    ]
  },
  {
    title: "Retirement Planning",
    icon: Users,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    articles: [
      {
        title: "EPF vs PPF vs NPS",
        description: "Comparing different retirement savings options",
        readTime: "10 min read",
        level: "Intermediate"
      },
      {
        title: "How Much Do You Need to Retire?",
        description: "Calculating your retirement corpus requirement",
        readTime: "9 min read",
        level: "Intermediate"
      },
      {
        title: "Early Retirement Planning",
        description: "Strategies for achieving financial independence",
        readTime: "14 min read",
        level: "Advanced"
      }
    ]
  }
]

const quickTips = [
  "Start investing early - time is your biggest advantage",
  "Diversify your investments across different asset classes",
  "Review and rebalance your portfolio annually",
  "Don&apos;t try to time the market - stay invested",
  "Keep your emergency fund in liquid investments",
  "Take advantage of employer matching in retirement plans",
  "Understand the power of compound interest",
  "Avoid lifestyle inflation as your income grows"
]

export default function FinancialEducationPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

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
            Financial Education Hub
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master personal finance with our comprehensive guides, articles, and resources 
            designed to help you make informed financial decisions.
          </p>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl border border-primary/20">
            <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
              <GraduationCap className="w-6 h-6 mr-2 text-primary" />
              Quick Financial Tips
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickTips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-background/50 p-4 rounded-lg border border-border/50"
                >
                  <p className="text-sm text-foreground">{tip}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Education Categories */}
        <div className="space-y-8">
          {educationCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + categoryIndex * 0.1 }}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              <div className={`p-6 ${category.bgColor}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center`}>
                      <category.icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-foreground">
                        {category.title}
                      </h2>
                      <p className="text-muted-foreground">
                        {category.articles.length} articles available
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCategory(
                      selectedCategory === category.title ? null : category.title
                    )}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    {selectedCategory === category.title ? "Hide" : "View Articles"}
                  </button>
                </div>
              </div>

              {selectedCategory === category.title && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-6 border-t border-border"
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.articles.map((article, articleIndex) => (
                      <motion.div
                        key={article.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: articleIndex * 0.1 }}
                        className="group cursor-pointer"
                      >
                        <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-md">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {article.title}
                            </h3>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              article.level === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              article.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                              'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                              {article.level}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {article.description}
                          </p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{article.readTime}</span>
                            <span className="text-primary group-hover:underline">
                              Read more →
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Apply What You&apos;ve Learned?
            </h2>
            <p className="text-xl opacity-90 mb-6 max-w-2xl mx-auto">
              Use our calculators to put your financial knowledge into practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/calculators"
                className="inline-flex items-center px-6 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Try Our Calculators
              </Link>
              <Link
                href="/salary-breakdown"
                className="inline-flex items-center px-6 py-3 border border-primary-foreground/20 text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                <DollarSign className="w-5 h-5 mr-2" />
                Calculate Your Salary
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
