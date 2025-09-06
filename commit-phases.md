# Git Commit Strategy for Salaryfy.io

## Phase-Based Commits

### Phase 1: Project Setup ✅ (Committed)

```bash
git commit -m "feat: initial project setup with Next.js, TypeScript, and TailwindCSS

- Set up Next.js 14 with App Router
- Configure TypeScript for type safety
- Add TailwindCSS for styling
- Install core dependencies (Framer Motion, Lucide React, Radix UI)
- Create basic project structure with components and pages
- Add theme provider for light/dark mode support
- Configure ESLint and build tools
- Add comprehensive README with setup instructions

This commit establishes the foundation for the Salaryfy.io financial platform."
```

### Phase 2: Core Features ✅ (Committed)

```bash
git commit -m "feat: implement core financial features

- Add salary breakdown calculator with detailed calculations
- Implement tax calculator with current tax slabs
- Create financial education hub with categorized content
- Build EMI and SIP calculators with lazy loading
- Add responsive navigation with theme toggle
- Implement professional UI/UX design
- Add footer with social links and information

Features include real-time calculations, interactive forms, and educational content."
```

### Phase 3: Performance Optimization ✅ (Committed)

```bash
git commit -m "perf: optimize application performance and user experience

- Implement code splitting with lazy loading
- Add performance monitoring for Core Web Vitals
- Optimize bundle size with tree shaking
- Add caching strategies for static assets
- Implement skeleton loading states
- Add responsive design optimizations
- Configure Next.js for production performance

Performance improvements include faster load times and better user experience."
```

## Future Development Phases

### Phase 4: API Integration (Future)

```bash
git commit -m "feat: integrate external APIs for real-time data

- Add API integration for current tax rates
- Implement real-time currency conversion
- Add financial data fetching from external sources
- Create error handling for API failures
- Add loading states for API calls

This enables real-time financial data updates."
```

### Phase 5: Advanced Features (Future)

```bash
git commit -m "feat: add advanced financial tools and features

- Implement investment portfolio tracker
- Add goal-based financial planning
- Create expense tracking functionality
- Add data export capabilities
- Implement user preferences and settings

Advanced features for comprehensive financial management."
```

### Phase 6: Testing & Quality (Future)

```bash
git commit -m "test: add comprehensive testing suite

- Add unit tests for calculator functions
- Implement integration tests for API calls
- Add end-to-end tests for user workflows
- Create performance testing suite
- Add accessibility testing

Ensures code quality and reliability."
```

## Daily Development Workflow

### 1. Check Status

```bash
git status
```

### 2. Add Changes

```bash
# Add specific files
git add src/components/new-component.tsx

# Add all changes
git add .
```

### 3. Commit with Meaningful Message

```bash
git commit -m "feat(calculator): add retirement planning calculator

- Implement retirement corpus calculation
- Add monthly investment recommendations
- Create visual progress indicators
- Add age-based planning suggestions

Helps users plan for retirement with personalized recommendations."
```

### 4. Push to Remote (when ready)

```bash
git push origin main
```

## Branch Strategy

### Main Branches

- `main`: Production-ready code
- `develop`: Development integration branch

### Feature Branches

- `feature/salary-calculator`
- `feature/tax-calculator`
- `feature/performance-optimization`

### Example Feature Branch Workflow

```bash
# Create feature branch
git checkout -b feature/new-calculator

# Make changes and commit
git add .
git commit -m "feat: add new calculator feature"

# Switch back to main
git checkout main

# Merge feature
git merge feature/new-calculator

# Delete feature branch
git branch -d feature/new-calculator
```

## Commit Message Examples

### Good Commit Messages

```bash
feat(ui): add dark mode toggle button
fix(calc): correct tax calculation formula
docs: update README with installation steps
perf: optimize image loading with lazy loading
refactor: extract calculator logic into separate hooks
```

### Bad Commit Messages

```bash
git commit -m "fix stuff"
git commit -m "update"
git commit -m "changes"
```

## Quick Commands Reference

```bash
# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "your message here"

# View commit history
git log --oneline

# View changes
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (lose changes)
git reset --hard HEAD~1
```

