import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default stripePromise;

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    description: 'Perfect for exploring',
    features: ['1 Business Idea', 'Limited AI Generations', 'Basic Website'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    description: 'For serious entrepreneurs',
    features: ['Unlimited Businesses', 'Unlimited AI Generations', 'Custom Domain Support', 'PDF Business Plans'],
  },
  {
    id: 'agency',
    name: 'Agency',
    price: '$99',
    description: 'For teams and scaling',
    features: ['Everything in Pro', 'White-label Support', 'Team Collaboration', 'Priority Support'],
  }
]
