"use client"

import { lazy, Suspense } from "react"
import { motion } from "framer-motion"
import Link from "next/link"

// Lazy load heavy components
const LazyCalculator = lazy(() => import("./calculators/emi-calculator"))
const LazySIPCalculator = lazy(() => import("./calculators/sip-calculator"))

// Loading skeleton components
const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="bg-muted/50 h-64 rounded-xl"></div>
  </div>
)

// Removed unused SkeletonText component

// Optimized motion components with reduced motion support
export const OptimizedMotionDiv = ({ children, ...props }: React.ComponentProps<typeof motion.div>) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Lazy loaded calculator wrapper
export const LazyCalculatorWrapper = ({ type }: { type: 'emi' | 'sip' }) => {
  return (
    <Suspense fallback={<SkeletonCard />}>
      {type === 'emi' ? <LazyCalculator /> : <LazySIPCalculator />}
    </Suspense>
  )
}

// Optimized feature card
interface Feature {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  href: string
  color: string
}

export const OptimizedFeatureCard = ({ feature, index }: { feature: Feature, index: number }) => {
  return (
    <OptimizedMotionDiv
      transition={{ delay: index * 0.1 }}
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
    </OptimizedMotionDiv>
  )
}
