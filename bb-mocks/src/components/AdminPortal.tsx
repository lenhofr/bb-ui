'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  BarChart3, 
  Users, 
  FileText, 
  Settings, 
  Bell, 
  Search,
  Plus,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react'

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[oklch(0.25_0.08_255)] border-b border-[oklch(0.18_0.1_255)]">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/bb_logo.png" alt="Barrister Booster" className="h-8 w-auto" />
            <h1 className="text-2xl font-bold text-white">Barrister Booster</h1>
            <Badge variant="secondary" className="bg-[oklch(0.7_0.02_220)] text-[oklch(0.25_0.08_255)]">Admin Dashboard</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-[oklch(0.35_0.06_255)]">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="relative text-white hover:bg-[oklch(0.35_0.06_255)]">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </Button>
            <Avatar>
              <AvatarImage src="/admin-avatar.jpg" />
              <AvatarFallback className="bg-[oklch(0.7_0.02_220)] text-[oklch(0.25_0.08_255)]">AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white border-r-2 border-[oklch(0.7_0.02_220)] min-h-screen">
          <div className="p-4">
            <div className="space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'clients', label: 'Client Management', icon: Users },
                { id: 'content', label: 'Content Oversight', icon: FileText },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === id 
                      ? 'bg-[oklch(0.25_0.08_255)] text-white' 
                      : 'text-gray-700 hover:bg-[oklch(0.85_0.01_220)]'
                  }`}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Client
                </Button>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">127</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Content Generated</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2,847</div>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Traffic Increase</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">34%</div>
                    <p className="text-xs text-muted-foreground">Client websites</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$89,247</div>
                    <p className="text-xs text-muted-foreground">Monthly recurring</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Client Activity</CardTitle>
                    <CardDescription>Latest onboarding and status updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { firm: 'Johnson & Associates', status: 'New client onboarded', time: '2 hours ago', icon: CheckCircle, color: 'text-green-500' },
                        { firm: 'Miller Law Group', status: 'Content review pending', time: '4 hours ago', icon: Clock, color: 'text-yellow-500' },
                        { firm: 'Davis & Partners', status: 'Integration completed', time: '1 day ago', icon: CheckCircle, color: 'text-green-500' },
                        { firm: 'Thompson Legal', status: 'Compliance issue flagged', time: '2 days ago', icon: AlertCircle, color: 'text-red-500' },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <activity.icon className={`h-4 w-4 mt-1 ${activity.color}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{activity.firm}</p>
                            <p className="text-sm text-gray-500">{activity.status}</p>
                            <p className="text-xs text-gray-400">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Performance</CardTitle>
                    <CardDescription>Content generation and platform metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Content Generation Rate</span>
                        <Badge variant="secondary">98.7%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Platform Uptime</span>
                        <Badge variant="secondary">99.9%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Avg Response Time</span>
                        <Badge variant="secondary">1.2s</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Content Approval Rate</span>
                        <Badge variant="secondary">87%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'clients' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Client Management</h2>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Client
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Active Law Firms</CardTitle>
                  <CardDescription>Manage client accounts and configurations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Johnson & Associates', plan: 'Enterprise', status: 'Active', content: '47 posts/month', traffic: '+45%' },
                      { name: 'Miller Law Group', plan: 'Professional', status: 'Active', content: '23 posts/month', traffic: '+28%' },
                      { name: 'Davis & Partners', plan: 'Standard', status: 'Pending Setup', content: '0 posts', traffic: 'N/A' },
                      { name: 'Thompson Legal', plan: 'Professional', status: 'Active', content: '31 posts/month', traffic: '+52%' },
                    ].map((client, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarFallback>{client.name.split(' ')[0][0]}{client.name.split(' ')[1][0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{client.name}</p>
                            <p className="text-sm text-gray-500">{client.plan} Plan</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm font-medium">{client.content}</p>
                            <p className="text-xs text-gray-500">Content generated</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-green-600">{client.traffic}</p>
                            <p className="text-xs text-gray-500">Traffic increase</p>
                          </div>
                          <Badge variant={client.status === 'Active' ? 'default' : 'secondary'}>
                            {client.status}
                          </Badge>
                          <Button variant="outline" size="sm">Manage</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Content Oversight</h2>
              
              <Card>
                <CardHeader>
                  <CardTitle>Content Review Queue</CardTitle>
                  <CardDescription>AI-generated content pending review and approval</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: 'Understanding Medical Malpractice Claims in Texas', client: 'Johnson & Associates', status: 'Pending Review', risk: 'Medium', time: '2 hours ago' },
                      { title: 'Your Rights in a Personal Injury Case', client: 'Miller Law Group', status: 'Approved', risk: 'Low', time: '4 hours ago' },
                      { title: 'Recent Changes to Family Law Regulations', client: 'Davis & Partners', status: 'Needs Revision', risk: 'High', time: '6 hours ago' },
                      { title: 'Corporate Compliance Best Practices', client: 'Thompson Legal', status: 'Under Review', risk: 'Medium', time: '1 day ago' },
                    ].map((content, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{content.title}</p>
                          <p className="text-sm text-gray-500">{content.client} • {content.time}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge variant={content.risk === 'High' ? 'destructive' : content.risk === 'Medium' ? 'secondary' : 'default'}>
                            {content.risk} Risk
                          </Badge>
                          <Badge variant={content.status === 'Approved' ? 'default' : 'secondary'}>
                            {content.status}
                          </Badge>
                          <Button variant="outline" size="sm">Review</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}