'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  FileText, 
  Settings, 
  Bell, 
  Search,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Edit
} from 'lucide-react'

export default function CustomerPortal() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-[oklch(0.25_0.08_255)] shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-[oklch(0.25_0.08_255)]">Johnson & Associates</h1>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-[oklch(0.7_0.02_220)] text-[oklch(0.25_0.08_255)]">Powered by</Badge>
              <img src="/bb_logo.png" alt="Barrister Booster" className="h-6 w-auto" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.85_0.01_220)]">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="relative text-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.85_0.01_220)]">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 bg-[oklch(0.25_0.08_255)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
            </Button>
            <Avatar>
              <AvatarFallback className="bg-[oklch(0.25_0.08_255)] text-white">JA</AvatarFallback>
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
                { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
                { id: 'content', label: 'Content Review', icon: FileText },
                { id: 'calendar', label: 'Publishing Calendar', icon: Calendar },
                { id: 'analytics', label: 'Performance Analytics', icon: TrendingUp },
                { id: 'settings', label: 'Firm Settings', icon: Settings },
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
                <div className="flex space-x-2">
                  <Button variant="outline">Request Content</Button>
                  <Button>View Analytics</Button>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Website Traffic</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">+47%</div>
                    <p className="text-xs text-muted-foreground">vs last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Blog Posts Published</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">23</div>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Search Rankings</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">Keywords in top 10</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">8.3%</div>
                    <p className="text-xs text-muted-foreground">Average time on page</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Content & Notifications */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Content</CardTitle>
                    <CardDescription>Latest blog posts and updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { title: 'Understanding Personal Injury Claims in Texas', status: 'Published', date: '2 days ago', icon: CheckCircle, color: 'text-green-500' },
                        { title: 'Recent Changes to Medical Malpractice Law', status: 'Awaiting Review', date: '3 hours ago', icon: Clock, color: 'text-yellow-500' },
                        { title: 'Your Rights After a Car Accident', status: 'Published', date: '1 week ago', icon: CheckCircle, color: 'text-green-500' },
                        { title: 'Filing a Wrongful Death Lawsuit', status: 'Draft Ready', date: 'Just now', icon: AlertCircle, color: 'text-blue-500' },
                      ].map((content, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <content.icon className={`h-4 w-4 mt-1 ${content.color}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{content.title}</p>
                            <p className="text-sm text-gray-500">{content.status}</p>
                            <p className="text-xs text-gray-400">{content.date}</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Content Calendar</CardTitle>
                    <CardDescription>Upcoming and scheduled publications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { title: 'Workers Compensation Update', date: 'Tomorrow, 9:00 AM', type: 'Blog Post' },
                        { title: 'Social Media: Case Study Highlight', date: 'Oct 30, 2:00 PM', type: 'Social Media' },
                        { title: 'Newsletter: Monthly Legal Tips', date: 'Nov 1, 10:00 AM', type: 'Newsletter' },
                        { title: 'Blog: Estate Planning Basics', date: 'Nov 3, 11:00 AM', type: 'Blog Post' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{item.title}</p>
                            <p className="text-xs text-gray-500">{item.date}</p>
                          </div>
                          <Badge variant="outline">{item.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Content Review</h2>
                <Button variant="outline">Request New Content</Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Pending Review</CardTitle>
                  <CardDescription>AI-generated content awaiting your approval</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: 'Understanding Statute of Limitations in Personal Injury Cases', excerpt: 'When you\'ve been injured due to someone else\'s negligence, understanding the statute of limitations...', wordCount: 847, readTime: '3 min read', status: 'Ready for Review' },
                      { title: 'What to Do After a Slip and Fall Accident', excerpt: 'Slip and fall accidents can happen anywhere and at any time. Whether you\'re at a grocery store...', wordCount: 923, readTime: '4 min read', status: 'Minor Edits Needed' },
                    ].map((content, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2">{content.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">{content.excerpt}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span>{content.wordCount} words</span>
                              <span>{content.readTime}</span>
                              <Badge variant="secondary">{content.status}</Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="mr-1 h-3 w-3" />
                              Preview
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="mr-1 h-3 w-3" />
                              Edit
                            </Button>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">Request Changes</Button>
                            <Button size="sm">Approve & Schedule</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Performance Analytics</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Website Traffic Overview</CardTitle>
                    <CardDescription>Monthly website visitors and page views</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
                      <p className="text-gray-500">Traffic Chart Placeholder</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Performing Content</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { title: 'Car Accident Claims Guide', views: '2,847', engagement: '12.3%' },
                        { title: 'Medical Malpractice FAQ', views: '1,934', engagement: '9.8%' },
                        { title: 'Workers Comp Benefits', views: '1,756', engagement: '8.9%' },
                      ].map((content, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium">{content.title}</p>
                            <p className="text-xs text-gray-500">{content.views} views</p>
                          </div>
                          <Badge variant="outline">{content.engagement}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}