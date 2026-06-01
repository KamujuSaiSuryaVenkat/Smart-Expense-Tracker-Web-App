const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dbService = require('../models/dbService');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields (name, email, password).' });
    }

    // Check if user already exists
    const existingUser = await dbService.User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await dbService.User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    // Create JWT token
    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET || 'fallback_secret_for_local_development',
      { expiresIn: '30d' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter both email and password.' });
    }

    // Find user
    const user = await dbService.User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    // Match password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'fallback_secret_for_local_development',
      { expiresIn: '30d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await dbService.User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    
    res.json({
      id: user._id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error retrieving user profile.' });
  }
};

const seedSampleDataForUser = async (userId) => {
  const existingExpenses = await dbService.Expense.find({ userId });
  if (existingExpenses.length > 0) {
    return;
  }

  const sampleExpenses = [
    { title: 'Monthly salary', amount: 7200, category: 'Salary', type: 'income', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 35).toISOString(), description: 'Primary income deposit' },
    { title: 'Grocery essentials', amount: 420, category: 'Groceries', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 30).toISOString(), description: 'Weekly supermarket shopping' },
    { title: 'Electricity bill', amount: 180, category: 'Utilities', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 28).toISOString(), description: 'Monthly utilities payment' },
    { title: 'Restaurant dinner', amount: 95, category: 'Dining Out', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 22).toISOString(), description: 'Date night dining' },
    { title: 'Gym membership', amount: 55, category: 'Health', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 20).toISOString(), description: 'Monthly fitness plan' },
    { title: 'Freelance payment', amount: 1400, category: 'Salary', type: 'income', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 16).toISOString(), description: 'Consulting work' },
    { title: 'Online shopping', amount: 210, category: 'Shopping', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 12).toISOString(), description: 'New work-from-home essentials' },
    { title: 'Gas refill', amount: 48, category: 'Travel', type: 'expense', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 8).toISOString(), description: 'Weekend trip fuel' },
    { title: 'Insurance refund', amount: 320, category: 'Investment', type: 'income', date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 4).toISOString(), description: 'Annual policy rebate' }
  ];

  const currentMonth = new Date().toISOString().slice(0, 7);
  const sampleBudgets = [
    { category: 'Groceries', limit: 600, month: currentMonth, userId },
    { category: 'Dining Out', limit: 280, month: currentMonth, userId },
    { category: 'Utilities', limit: 220, month: currentMonth, userId },
    { category: 'Travel', limit: 180, month: currentMonth, userId }
  ];

  const sampleGoals = [
    { title: 'Emergency fund', targetAmount: 5000, currentAmount: 2150, desiredDate: new Date(new Date().setMonth(new Date().getMonth() + 8)).toISOString(), userId },
    { title: 'Vacation savings', targetAmount: 2200, currentAmount: 860, desiredDate: new Date(new Date().setMonth(new Date().getMonth() + 5)).toISOString(), userId }
  ];

  const createPromises = [];
  sampleExpenses.forEach((expense) => {
    createPromises.push(dbService.Expense.create({ ...expense, userId }));
  });
  sampleBudgets.forEach((budget) => {
    createPromises.push(dbService.Budget.create(budget));
  });
  sampleGoals.forEach((goal) => {
    createPromises.push(dbService.SavingGoal.create(goal));
  });

  await Promise.all(createPromises);
};

const seedSampleData = async (req, res) => {
  try {
    const userId = req.user.id;
    await seedSampleDataForUser(userId);
    res.status(201).json({ message: 'Sample account data uploaded successfully.' });
  } catch (error) {
    console.error('Error seeding sample data:', error);
    res.status(500).json({ message: 'Server error creating sample data.' });
  }
};

const getOrCreateDemoUser = async () => {
  const demoEmail = 'demo@smartexpense.app';
  const demoPassword = 'DemoPass123!';

  let demoUser = await dbService.User.findOne({ email: demoEmail });
  if (!demoUser) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(demoPassword, salt);
    demoUser = await dbService.User.create({
      name: 'Demo User',
      email: demoEmail,
      password: hashedPassword
    });
  }
  return demoUser;
};

const demoLogin = async (req, res) => {
  try {
    const demoUser = await getOrCreateDemoUser();
    await seedSampleDataForUser(demoUser._id);

    const token = jwt.sign(
      { id: demoUser._id },
      process.env.JWT_SECRET || 'fallback_secret_for_local_development',
      { expiresIn: '30d' }
    );

    res.json({
      token,
      user: {
        id: demoUser._id,
        name: demoUser.name,
        email: demoUser.email
      }
    });
  } catch (error) {
    console.error('Demo login error:', error);
    res.status(500).json({ message: 'Server error signing in demo account.' });
  }
};

module.exports = { register, login, getMe, seedSampleData, demoLogin };
