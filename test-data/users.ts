export const Users = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  locked: {
    username: process.env.LOCKED_USER || 'locked_out_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  problem: {
    username: process.env.PROBLEM_USER || 'problem_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  performance_glitch: {
    username: 'performance_glitch_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
} as const;

export const CheckoutData = {
  valid: {
    firstName: 'Lokanath',
    lastName: 'Sahu',
    postalCode: '560037',
  },
  empty: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
} as const;
