import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Invoice Tax Categorizer — Auto-categorize invoices for tax filing',
  description: 'Connect Stripe and automatically categorize invoice line items into tax-deductible categories. Built for freelancers and small business owners.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7a76a5bf-534c-4e9f-a3a9-b0144762e76f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
