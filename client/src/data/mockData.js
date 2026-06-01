export const navItems = [
  { label: 'Overview', path: '/dashboard', icon: 'home' },
  { label: 'Transactions', path: '/transactions', icon: 'credit-card' },
  { label: 'Budgets', path: '/budgets', icon: 'pie-chart' },
  { label: 'Analytics', path: '/analytics', icon: 'bar-chart-3' },
  { label: 'Settings', path: '/settings', icon: 'settings' }
];

export const dashboardCards = [
  { label: 'Net Worth', value: '$42.8K', trend: '+8.4%', tone: 'primary' },
  { label: 'Cash Available', value: '$14.2K', trend: '+4.1%', tone: 'success' },
  { label: 'Budget Health', value: '83/100', trend: '+6 pts', tone: 'warning' },
  { label: 'Savings Rate', value: '22%', trend: '+1.8%', tone: 'success' }
];

export const sampleVisualizationData = {
  cashflow: [
    { month: 'Jan', income: 8500, expense: 5900 },
    { month: 'Feb', income: 9200, expense: 6100 },
    { month: 'Mar', income: 10400, expense: 7000 },
    { month: 'Apr', income: 11200, expense: 7400 },
    { month: 'May', income: 12350, expense: 7600 },
    { month: 'Jun', income: 12900, expense: 7800 }
  ],
  categoryBreakdown: [
    { name: 'Essentials', value: 32 },
    { name: 'Travel', value: 22 },
    { name: 'Dining', value: 18 },
    { name: 'Wellness', value: 14 },
    { name: 'Savings', value: 14 }
  ],
  spendingHeatmap: [
    { day: 'Mon', value: 38 },
    { day: 'Tue', value: 54 },
    { day: 'Wed', value: 46 },
    { day: 'Thu', value: 68 },
    { day: 'Fri', value: 59 },
    { day: 'Sat', value: 42 },
    { day: 'Sun', value: 29 }
  ],
  analyticsCards: [
    { label: 'Expense Efficiency', value: '76%', description: 'You are spending 12% less on essentials vs last month.' },
    { label: 'Savings Velocity', value: '24%', description: 'Your savings pace is ahead of target for this quarter.' },
    { label: 'Income Reliability', value: '94%', description: 'Recurring deposits are stable and predictable.' }
  ]
};

export const cashflowData = sampleVisualizationData.cashflow;

export const transactionGroups = [
  {
    day: 'Today',
    items: [
      { id: 't-01', title: 'Airbnb stay', category: 'Travel', amount: -420.0, time: '10:32', label: 'Travel' },
      { id: 't-02', title: 'Coffee subscription', category: 'Essentials', amount: -12.9, time: '08:18', label: 'Lifestyle' }
    ]
  },
  {
    day: 'May 30',
    items: [
      { id: 't-03', title: 'Salary deposit', category: 'Income', amount: 5300.0, time: '09:00', label: 'Income' },
      { id: 't-04', title: 'Groceries', category: 'Essentials', amount: -78.35, time: '19:42', label: 'Food' }
    ]
  }
];

export const budgetMeters = [
  { title: 'Essentials', used: 68, limit: 80, accent: 'primary' },
  { title: 'Travel', used: 54, limit: 70, accent: 'success' },
  { title: 'Dining', used: 89, limit: 110, accent: 'warning' }
];

export const categoryBreakdown = sampleVisualizationData.categoryBreakdown;

export const insights = [
  { title: 'Budget Alert', body: 'Your dining category is 12% above typical pace this week.', tone: 'warning' },
  { title: 'Savings Momentum', body: 'You have maintained a 12-day streak of positive net cashflow.', tone: 'success' },
  { title: 'Forecast signal', body: 'Next month forecast is stable. Consider increasing savings by 6%.', tone: 'primary' }
];

export const analyticsCards = sampleVisualizationData.analyticsCards;

export const categoryChartData = sampleVisualizationData.categoryBreakdown;

export const spendingHeatmap = sampleVisualizationData.spendingHeatmap;
