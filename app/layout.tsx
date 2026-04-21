import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ApplyIntel — AI Job Application OS',
  description: 'Paste a job URL. Get an ATS-optimized resume and cover letter in 60 seconds. The AI job application system that fights the machines — so you don\'t have to.',
  openGraph: {
    title: 'ApplyIntel — AI Job Application OS',
    description: 'Stop getting filtered out by robots. ApplyIntel reverse-engineers what every ATS is scanning for and builds your resume around it.',
    url: 'https://applyintel.vercel.app',
    siteName: 'ApplyIntel',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
