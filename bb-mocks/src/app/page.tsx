'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import AdminPortal from '@/components/AdminPortal'
import CustomerPortal from '@/components/CustomerPortal'
import DemoSite from '@/components/DemoSite'

export default function Home() {
  const [activeView, setActiveView] = useState('demo')

  if (activeView !== 'home') {
    return (
      <div>
        <div className="fixed top-4 right-4 z-50 space-x-2">
          <Button 
            variant="outline" 
            onClick={() => setActiveView('home')}
            className="bg-white shadow-lg border-[oklch(0.25_0.08_255)] text-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.25_0.08_255)] hover:text-white"
          >
            ← Back to Menu
          </Button>
        </div>
        {activeView === 'admin' && <AdminPortal />}
        {activeView === 'customer' && <CustomerPortal />}
        {activeView === 'demo' && <DemoSite />}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.95_0.01_220)] to-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <img src="/bb_logo.png" alt="Barrister Booster" className="h-16 w-auto" />
            <div>
              <h1 className="text-4xl font-bold text-[oklch(0.25_0.08_255)] mb-2">
                Barrister Booster
              </h1>
              <p className="text-lg text-[oklch(0.7_0.02_220)]">
                Law Firm Content Platform
              </p>
            </div>
          </div>
          <p className="text-xl text-gray-600 mb-8">
            Interactive mockups for the three main components of the platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-[oklch(0.25_0.08_255)]">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-[oklch(0.25_0.08_255)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <CardTitle className="text-xl">Admin Portal</CardTitle>
              <CardDescription>
                Internal operations dashboard for managing clients, content oversight, and platform analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Client management dashboard</li>
                <li>• Content generation oversight</li>
                <li>• Performance analytics</li>
                <li>• Billing and subscription management</li>
              </ul>
              <Button 
                onClick={() => setActiveView('admin')}
                className="w-full bg-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.18_0.1_255)] text-white"
              >
                View Admin Portal
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-[oklch(0.7_0.02_220)]">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-[oklch(0.7_0.02_220)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <CardTitle className="text-xl">Customer Portal</CardTitle>
              <CardDescription>
                Law firm client interface for content review, approval, and performance tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Content preview and approval</li>
                <li>• Publishing calendar management</li>
                <li>• Performance analytics dashboard</li>
                <li>• Firm profile configuration</li>
              </ul>
              <Button 
                onClick={() => setActiveView('customer')}
                className="w-full bg-[oklch(0.7_0.02_220)] hover:bg-[oklch(0.6_0.03_220)] text-white"
              >
                View Customer Portal
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-[oklch(0.35_0.06_255)]">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-[oklch(0.35_0.06_255)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                </svg>
              </div>
              <CardTitle className="text-xl">Demo/Marketing Site</CardTitle>
              <CardDescription>
                Public-facing website showcasing platform benefits and generating leads
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Before/after case studies</li>
                <li>• Interactive platform demos</li>
                <li>• ROI calculator tools</li>
                <li>• Lead generation forms</li>
              </ul>
              <Button 
                onClick={() => setActiveView('demo')}
                className="w-full bg-[oklch(0.35_0.06_255)] hover:bg-[oklch(0.25_0.08_255)] text-white"
              >
                View Demo Site
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle>About These Mockups</CardTitle>
              <CardDescription>
                These are static UI mockups created to visualize the three main components of the Law Firm Content Platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Admin Portal Features</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Dashboard with key metrics</li>
                    <li>• Client management interface</li>
                    <li>• Content oversight tools</li>
                    <li>• System performance monitoring</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Customer Portal Features</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Content review workflows</li>
                    <li>• Performance analytics</li>
                    <li>• Publishing calendar</li>
                    <li>• Firm settings management</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Demo Site Features</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Before/after comparisons</li>
                    <li>• Feature showcases</li>
                    <li>• Success stories</li>
                    <li>• Lead generation tools</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
