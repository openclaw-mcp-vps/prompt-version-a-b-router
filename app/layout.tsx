import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptRouter — Split Test AI Prompts with Traffic Routing',
  description: 'Route production AI traffic between prompt versions, track conversion metrics, and automatically promote winning variants. Built for AI-powered SaaS companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0fafcd24-0198-41b1-b9f5-cd00cc120c33"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
