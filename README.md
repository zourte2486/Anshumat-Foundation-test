# Salaryfy.io - Financial Awareness & Empowerment Platform

A comprehensive financial awareness platform built with Next.js, TypeScript, and TailwindCSS that helps individuals understand their salary, taxation, and investments with clarity and transparency.

## 🚀 Features

### Core Functionality

- **Salary Breakdown Calculator** - Detailed breakdown of salary components including basic salary, HRA, allowances, and deductions
- **Tax Calculator** - Comprehensive income tax calculation with current tax slabs and deductions
- **Financial Education Hub** - Educational content covering personal finance, investments, and tax planning
- **Financial Calculators** - EMI, SIP, FD, and retirement planning calculators

### Technical Features

- **Modern UI/UX** - Clean, professional design with smooth animations
- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Dark/Light Mode** - Theme switcher with system preference detection
- **Accessibility** - ARIA labels, keyboard navigation, and screen reader support
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **TypeScript** - Full type safety and better development experience

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives
- **Theme**: next-themes
- **Deployment**: Vercel (ready)

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Local Development

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd salaryfy
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
salaryfy/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── salary-breakdown/   # Salary breakdown calculator
│   │   ├── tax-info/          # Tax calculator and information
│   │   ├── financial-education/ # Educational content
│   │   ├── calculators/       # Financial calculators
│   │   ├── layout.tsx         # Root layout with theme provider
│   │   └── page.tsx           # Homepage
│   ├── components/            # Reusable components
│   │   ├── navigation.tsx     # Main navigation
│   │   └── theme-provider.tsx # Theme context provider
│   ├── lib/                   # Utility functions
│   ├── types/                 # TypeScript type definitions
│   └── hooks/                 # Custom React hooks
├── public/                    # Static assets
├── tailwind.config.js         # TailwindCSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🎨 Design System

### Color Palette

- **Primary**: Blue (#3B82F6) - Trust and professionalism
- **Secondary**: Gray (#6B7280) - Neutral and balanced
- **Success**: Green (#10B981) - Positive actions and results
- **Warning**: Yellow (#F59E0B) - Caution and attention
- **Error**: Red (#EF4444) - Errors and destructive actions

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, clear hierarchy
- **Body Text**: Readable, accessible contrast ratios

### Components

- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Primary, secondary, and ghost variants
- **Forms**: Clean inputs with focus states
- **Navigation**: Responsive, accessible menu

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **ARIA Labels**: Proper labeling for screen readers
- **Color Contrast**: WCAG AA compliant color ratios
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper heading hierarchy and landmarks

## 🧮 Calculator Features

### Salary Breakdown Calculator

- Gross salary input
- Automatic calculation of basic salary, HRA, allowances
- Provident Fund and tax deductions
- Net take-home salary calculation
- Visual breakdown with charts

### Tax Calculator

- Current tax slab calculations
- Comprehensive deduction options
- Real-time tax computation
- Effective tax rate calculation
- Tax optimization suggestions

### Financial Calculators

- **EMI Calculator**: Home, car, and personal loan calculations
- **SIP Calculator**: Systematic Investment Plan returns
- **FD Calculator**: Fixed Deposit maturity calculations
- **Retirement Calculator**: Retirement corpus planning

## 🎯 Key Features Implemented

### ✅ Assignment Requirements Met

- [x] HTML5, CSS3, TypeScript
- [x] Next.js framework
- [x] TailwindCSS for styling
- [x] Professional, informative UI
- [x] Responsive design across all devices
- [x] Clean, modern UI/UX
- [x] Smooth animations & transitions (Framer Motion)
- [x] Theme switcher (Light/Dark mode)
- [x] Accessibility features

### 🚀 Extra Features Added

- [x] Comprehensive financial calculators
- [x] Educational content hub
- [x] Interactive salary breakdown
- [x] Real-time tax calculations
- [x] Modern design system
- [x] Mobile-first responsive design
- [x] TypeScript for type safety
- [x] Component-based architecture

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Manual Deployment

```bash
npm run build
npm start
```

## 📊 Performance Optimizations

- **Next.js App Router**: Latest routing system for better performance
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for faster loading
- **Tree Shaking**: Unused code elimination
- **Lazy Loading**: Components loaded on demand

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@salaryfy.io or create an issue in the repository.

## 🎉 Acknowledgments

- Next.js team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Lucide React for beautiful icons
- Radix UI for accessible components

---

**Built with ❤️ for financial empowerment and education**
