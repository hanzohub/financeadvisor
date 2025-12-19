# Personal Finance Tracker

A comprehensive personal finance management application built with Next.js 15, featuring user authentication, expense tracking, budgeting tools, and data visualization.

## Features

### Core Features
- **User Authentication**: Secure login and registration system
- **Dashboard**: Overview with key metrics, charts, and recent activity
- **Income & Expense Tracking**: Manual transaction entry with categorization
- **Budgeting Tools**: Set spending limits per category and track progress
- **Data Visualization**: Interactive charts (pie, bar, line) showing spending patterns

### Advanced Features
- **Goal Setting**: Create and monitor financial goals with deadline tracking
- **Investment Tracking**: Monitor stock portfolios and investment performance
- **Debt Management**: Track loans and credit card debt with payoff progress
- **Bank Integration**: Connect bank accounts for transaction syncing (UI ready)
- **Reports**: Generate and export financial reports
- **Notifications**: Customizable alerts and preferences

### Payment Plans
- **Basic** ($0/month): Core features with basic analytics
- **Premium** ($9.99/month): Advanced features + investment tracking
- **Enterprise** ($29.99/month): All features + priority support

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Charts**: Recharts
- **Icons**: Lucide React
- **Payment**: Paystack integration

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd personal-finance-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional):
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Accounts

Use these credentials to test different plan tiers:

### Admin/Enterprise Plan
- **Email**: admin@financetracker.com
- **Password**: admin123

### Enterprise User
- **Email**: enterprise@example.com
- **Password**: enterprise123

### Premium User
- **Email**: premium@example.com
- **Password**: premium123

### Basic User
- **Email**: basic@example.com
- **Password**: basic123

## Project Structure

```
├── app/
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard and feature pages
│   ├── payment/           # Payment processing
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── auth-provider.tsx # Authentication context
│   └── dashboard-*.tsx   # Dashboard components
├── lib/
│   ├── auth.ts           # Authentication utilities
│   ├── mock-data.ts      # Demo data
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Deployment

### cPanel Hosting
See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed cPanel deployment instructions.

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy

### Other Platforms
The application can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean
- AWS
- Google Cloud

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Features by Plan

| Feature | Basic | Premium | Enterprise |
|---------|-------|---------|------------|
| Transaction Tracking | ✅ | ✅ | ✅ |
| Basic Analytics | ✅ | ✅ | ✅ |
| Budgeting Tools | ✅ | ✅ | ✅ |
| Goal Setting | ❌ | ✅ | ✅ |
| Investment Tracking | ❌ | ✅ | ✅ |
| Debt Management | ❌ | ✅ | ✅ |
| Advanced Reports | ❌ | ✅ | ✅ |
| Bank Integration | ❌ | ❌ | ✅ |
| Priority Support | ❌ | ❌ | ✅ |
| Custom Categories | ❌ | ❌ | ✅ |

## Customization

### Adding New Categories
Edit `lib/mock-data.ts` and add to the categories array:
```typescript
{ id: 'new-category', name: 'New Category', icon: IconName, color: '#hexcolor' }
```

### Changing Color Scheme
Update the design tokens in `app/globals.css`:
```css
:root {
  --primary: 220 90% 56%;
  --secondary: 220 20% 95%;
  /* ... other colors */
}
```

### Adding Payment Methods
The application currently supports Paystack. To add other providers:
1. Update `app/payment/page.tsx`
2. Add provider-specific logic
3. Configure environment variables

## Security Notes

⚠️ **Important**: This demo application uses localStorage for data persistence. For production use:

1. Implement proper backend with database (PostgreSQL, MySQL, MongoDB)
2. Use secure authentication (Auth0, Supabase, NextAuth.js)
3. Add password hashing (bcrypt)
4. Implement HTTPS
5. Add input validation and sanitization
6. Set up proper session management
7. Implement rate limiting
8. Add CSRF protection

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- GitHub Issues: [Create an issue]
- Email: support@financetracker.com
- Documentation: See [DEPLOYMENT.md](DEPLOYMENT.md)

## Roadmap

- [ ] Real database integration (Supabase/PostgreSQL)
- [ ] Real-time bank sync via Plaid API
- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] Tax calculation and reporting
- [ ] Receipt scanning and OCR
- [ ] AI-powered insights and recommendations
- [ ] Shared accounts for families
- [ ] Two-factor authentication
- [ ] Dark mode

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Icons from [Lucide](https://lucide.dev/)
