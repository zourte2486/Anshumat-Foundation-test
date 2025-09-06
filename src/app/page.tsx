"use client"

import { motion } from "framer-motion"
import { ArrowRight, Calculator, DollarSign, GraduationCap, TrendingUp } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: DollarSign,
    title: "Salary Breakdown",
    description: "Understand every component of your salary with detailed breakdowns and explanations.",
    href: "/salary-breakdown",
    color: "text-green-600 dark:text-green-400"
  },
  {
    icon: Calculator,
    title: "Tax Calculator",
    description: "Calculate your taxes accurately and understand how different factors affect your take-home pay.",
    href: "/tax-info",
    color: "text-blue-600 dark:text-blue-400"
  },
  {
    icon: GraduationCap,
    title: "Financial Education",
    description: "Learn about personal finance, investments, and money management with our comprehensive guides.",
    href: "/financial-education",
    color: "text-purple-600 dark:text-purple-400"
  },
  {
    icon: TrendingUp,
    title: "Investment Tools",
    description: "Explore investment options and calculate potential returns with our financial calculators.",
    href: "/calculators",
    color: "text-orange-600 dark:text-orange-400"
  }
]

const stats = [
  { label: "Users Empowered", value: "10,000+" },
  { label: "Tax Calculations", value: "50,000+" },
  { label: "Financial Guides", value: "100+" },
  { label: "Countries Supported", value: "25+" }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Take Control of Your
                <span className="text-primary block">Financial Future</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
                Understand your salary, master taxation, and make informed investment decisions 
                with our comprehensive financial awareness platform.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/salary-breakdown"
                className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/financial-education"
                className="inline-flex items-center px-8 py-4 border border-border rounded-lg font-semibold hover:bg-accent transition-colors"
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Financial Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and knowledge you need 
              to make informed financial decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={feature.href}>
                  <div className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 h-full">
                    <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Financial Life?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already taken control of their finances 
              with Salaryfy.io
            </p>
            <Link
              href="/calculators"
              className="inline-flex items-center px-8 py-4 bg-primary-foreground text-primary rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors group"
            >
              Start Calculating
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
