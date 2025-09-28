'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  Clock,
  Shield,
  Zap,
  BarChart3,
  Play,
  BookOpen,
  Download
} from 'lucide-react'

export default function DemoSite() {
  const [activeDemo, setActiveDemo] = useState('before')

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">LawContent Platform</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Features</Button>
              <Button variant="ghost">Pricing</Button>
              <Button variant="ghost">Case Studies</Button>
              <Button variant="outline">Sign In</Button>
              <Button>Start Free Trial</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Transform Your Law Firm&apos;s Online Presence
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              AI-powered content generation that drives traffic, establishes expertise, 
              and converts visitors into clients for your legal practice.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Demo */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              See the Transformation
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Real law firm websites before and after implementing our platform
            </p>
            
            <div className="flex justify-center mb-8">
              <div className="bg-white p-1 rounded-lg shadow-sm">
                <Button
                  variant={activeDemo === 'before' ? 'default' : 'ghost'}
                  onClick={() => setActiveDemo('before')}
                  className="mr-2"
                >
                  Before
                </Button>
                <Button
                  variant={activeDemo === 'after' ? 'default' : 'ghost'}
                  onClick={() => setActiveDemo('after')}
                >
                  After
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="shadow-lg">
                <CardContent className="p-0">
                  <div className="bg-gray-200 h-96 flex items-center justify-center">
                    <p className="text-gray-500 text-lg">
                      {activeDemo === 'before' ? 'Before: Static Website' : 'After: Dynamic Content Hub'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {activeDemo === 'before' ? (
                <>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Limited Content</h3>
                      <p className="text-gray-600">Static pages with outdated information</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Poor SEO Performance</h3>
                      <p className="text-gray-600">Low search rankings and minimal organic traffic</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">No Thought Leadership</h3>
                      <p className="text-gray-600">Lacks authority and expertise demonstration</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Fresh, Relevant Content</h3>
                      <p className="text-gray-600">Regular blog posts tailored to practice areas</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">45% Traffic Increase</h3>
                      <p className="text-gray-600">Higher search rankings and organic visibility</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Established Authority</h3>
                      <p className="text-gray-600">Recognized as local legal expert</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed Online
            </h2>
            <p className="text-xl text-gray-600">
              Our AI-powered platform handles content creation, compliance, and distribution automatically
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'AI Content Generation',
                description: 'Advanced AI creates practice-area specific blog posts and articles that establish your expertise.',
              },
              {
                icon: Shield,
                title: 'Legal Compliance',
                description: 'Built-in compliance checking ensures all content meets legal standards and ethical guidelines.',
              },
              {
                icon: BarChart3,
                title: 'Performance Analytics',
                description: 'Track traffic increases, search rankings, and ROI from your content marketing efforts.',
              },
              {
                icon: Clock,
                title: 'Time Savings',
                description: 'Save hours each week with automated content creation, review, and publishing workflows.',
              },
              {
                icon: TrendingUp,
                title: 'SEO Optimization',
                description: 'Every piece of content is optimized for search engines to drive more qualified traffic.',
              },
              {
                icon: Users,
                title: 'Client Acquisition',
                description: 'Turn website visitors into clients with compelling, trust-building content.',
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent>
                  <feature.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how law firms are transforming their online presence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                firm: 'Johnson & Associates',
                practice: 'Personal Injury',
                result: '+67% Traffic Increase',
                testimonial: 'Our online visibility improved dramatically within 3 months.',
                avatar: 'JA'
              },
              {
                firm: 'Miller Law Group',
                practice: 'Corporate Law',
                result: '+45% Lead Generation',
                testimonial: 'The quality of content and time savings are incredible.',
                avatar: 'ML'
              },
              {
                firm: 'Davis & Partners',
                practice: 'Family Law',
                result: '+89% Page Views',
                testimonial: 'We\'re now seen as the local experts in family law.',
                avatar: 'DP'
              },
            ].map((story, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Avatar className="mr-3">
                      <AvatarFallback>{story.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-gray-900">{story.firm}</h3>
                      <p className="text-sm text-gray-500">{story.practice}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">"{story.testimonial}"</p>
                  <Badge className="bg-green-100 text-green-800">{story.result}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Calculate Your Potential ROI
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how much revenue you could generate with increased website traffic
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <BarChart3 className="mr-2 h-5 w-5" />
              Free ROI Calculator
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Download className="mr-2 h-5 w-5" />
              Download Case Study
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">LawContent Platform</h3>
              <p className="text-gray-400">
                Transforming law firm marketing with AI-powered content generation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Case Studies</li>
                <li>ROI Calculator</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Blog</li>
                <li>Documentation</li>
                <li>Support</li>
                <li>Legal Guides</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Contact</li>
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LawContent Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}