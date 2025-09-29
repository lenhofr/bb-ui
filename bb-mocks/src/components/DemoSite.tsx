'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  CheckCircle,
  TrendingUp,
  Users,
  Clock,
  Shield,
  Zap,
  BarChart3,
  Play,
  Download
} from 'lucide-react'

export default function DemoSite() {
  const [activeDemo, setActiveDemo] = useState('before')

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-[oklch(0.25_0.08_255)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <img src="/bb_logo.png" alt="Barrister Booster" className="h-10 w-auto" />
              <h1 className="text-3xl font-bold text-[oklch(0.25_0.08_255)]">Barrister Booster</h1>
              <Badge className="ml-3 bg-[oklch(0.7_0.02_220)] text-[oklch(0.25_0.08_255)]" variant="secondary">barristerbooster.com</Badge>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-[oklch(0.25_0.08_255)] font-medium transition-colors">Features</a>
              <a href="#demo" className="text-gray-700 hover:text-[oklch(0.25_0.08_255)] font-medium transition-colors">Demo</a>
              <a href="#pricing" className="text-gray-700 hover:text-[oklch(0.25_0.08_255)] font-medium transition-colors">Pricing</a>
              <a href="#contact" className="text-gray-700 hover:text-[oklch(0.25_0.08_255)] font-medium transition-colors">Contact</a>
            </nav>
            <div className="flex space-x-4">
              <Button variant="outline" className="border-[oklch(0.25_0.08_255)] text-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.25_0.08_255)] hover:text-white">Login</Button>
              <Button className="bg-[oklch(0.25_0.08_255)] hover:bg-[oklch(0.18_0.1_255)] text-white">Start Free Trial</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[oklch(0.25_0.08_255)] to-[oklch(0.18_0.1_255)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl">
              <span className="block text-white">Boost Your Law Firm&apos;s</span>
              <span className="block text-blue-200">Online Presence</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-blue-100 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Barrister Booster delivers AI-powered, expert-level blog content that seamlessly integrates with your existing website to drive SEO growth and client engagement.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div className="rounded-md shadow">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
                  Get Started Free
                </Button>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
            {[
              { label: 'Law Firms Served', value: '500+' },
              { label: 'Blog Posts Generated', value: '10K+' },
              { label: 'Average Traffic Increase', value: '47%' },
              { label: 'Client Satisfaction', value: '98%' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">See Barrister Booster in Action</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compare a law firm&apos;s website before and after implementing our AI-powered content strategy.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-md">
              <Button
                variant={activeDemo === 'before' ? 'default' : 'ghost'}
                onClick={() => setActiveDemo('before')}
                className="px-6 py-2"
              >
                Before Barrister Booster
              </Button>
              <Button
                variant={activeDemo === 'after' ? 'default' : 'ghost'}
                onClick={() => setActiveDemo('after')}
                className="px-6 py-2"
              >
                After Barrister Booster
              </Button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            {activeDemo === 'before' && (
              <Card className="shadow-lg">
                <CardContent className="p-0">
                  <div className="bg-gray-100 p-8 text-center">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Johnson & Associates - Before</h3>
                    <p className="text-gray-500">Basic website with minimal content and poor SEO performance</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeDemo === 'after' && (
              <Card className="shadow-lg">
                <CardContent className="p-0">
                  <div className="bg-blue-50 p-8 text-center">
                    <h3 className="text-xl font-semibold text-blue-700 mb-4">Johnson & Associates - After Barrister Booster</h3>
                    <p className="text-blue-600">Rich, SEO-optimized content with regular blog updates and improved rankings</p>
                    <div className="grid grid-cols-3 gap-4 mt-6 text-sm">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">+120%</div>
                        <div className="text-gray-600">Organic Traffic</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">+85%</div>
                        <div className="text-gray-600">Lead Generation</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">#3</div>
                        <div className="text-gray-600">Local Rankings</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Everything you need to dominate local legal SEO</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Barrister Booster&apos;s AI creates high-quality, legally accurate content tailored to your practice areas, helping you rank higher and attract more clients.
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Zap,
                  title: 'AI-Powered Content Generation',
                  description: 'Advanced AI creates expert-level legal content tailored to your practice areas and local market.',
                },
                {
                  icon: Shield,
                  title: 'Legally Accurate & Compliant',
                  description: 'All content is reviewed for legal accuracy and compliance with bar association guidelines.',
                },
                {
                  icon: TrendingUp,
                  title: 'SEO Optimization',
                  description: 'Content is optimized for search engines to improve your local rankings and visibility.',
                },
                {
                  icon: Clock,
                  title: 'Automated Publishing',
                  description: 'Set your schedule and let our system automatically publish fresh content to your website.',
                },
                {
                  icon: BarChart3,
                  title: 'Performance Analytics',
                  description: 'Track your website traffic, rankings, and engagement with detailed analytics dashboards.',
                },
                {
                  icon: Users,
                  title: 'Client Portal Access',
                  description: 'Review, edit, and approve content through an easy-to-use client portal interface.',
                },
              ].map((feature, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent>
                    <feature.icon className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-500">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What Our Clients Say</h2>
            <p className="mt-4 text-xl text-gray-600">Law firms across the country trust Barrister Booster</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              {
                quote: "Barrister Booster transformed our online presence. We've seen a 150% increase in website traffic and significantly more qualified leads.",
                author: "Sarah Johnson",
                firm: "Johnson & Associates",
                location: "Austin, TX",
              },
              {
                quote: "The AI-generated content is incredibly accurate and professional. It's like having a dedicated content team without the overhead.",
                author: "Michael Chen",
                firm: "Chen Legal Group", 
                location: "Seattle, WA",
              },
              {
                quote: "Our local search rankings improved dramatically. We're now consistently in the top 3 for our target keywords.",
                author: "Lisa Rodriguez",
                firm: "Rodriguez Law Firm",
                location: "Miami, FL",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent>
                  <p className="text-gray-600 mb-4">&quot;{testimonial.quote}&quot;</p>
                  <div className="flex items-center">
                    <Avatar className="h-10 w-10 mr-3">
                      <AvatarFallback>{testimonial.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.author}</p>
                      <p className="text-sm text-gray-500">{testimonial.firm}, {testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-xl text-gray-600">Choose the plan that fits your firm&apos;s needs</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              {
                name: 'Starter',
                price: '$297',
                period: '/month',
                description: 'Perfect for small firms getting started',
                features: [
                  '4 blog posts per month',
                  'Basic SEO optimization',
                  'Client portal access',
                  'Email support',
                ],
                cta: 'Start Free Trial',
                popular: false,
              },
              {
                name: 'Professional',
                price: '$597',
                period: '/month',
                description: 'Most popular for growing practices',
                features: [
                  '8 blog posts per month',
                  'Advanced SEO optimization',
                  'Social media integration',
                  'Priority support',
                  'Performance analytics',
                  'Content calendar',
                ],
                cta: 'Start Free Trial',
                popular: true,
              },
              {
                name: 'Enterprise',
                price: '$997',
                period: '/month',
                description: 'For large firms with multiple locations',
                features: [
                  '16 blog posts per month',
                  'Custom content strategy',
                  'Multi-location support',
                  'Dedicated account manager',
                  'Advanced analytics',
                  'White-label options',
                ],
                cta: 'Contact Sales',
                popular: false,
              },
            ].map((plan, index) => (
              <Card key={index} className={`p-6 relative ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500">
                    Most Popular
                  </Badge>
                )}
                <CardContent>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                    <div className="mt-2">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-500">{plan.period}</span>
                    </div>
                    <p className="mt-2 text-gray-500">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`} 
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Boost Your Practice?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of law firms using Barrister Booster to dominate their local market and attract more clients.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
              <Play className="mr-2 h-4 w-4" />
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Download className="mr-2 h-4 w-4" />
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
              <h3 className="text-xl font-bold text-blue-400 mb-4">Barrister Booster</h3>
              <p className="text-gray-400">
                AI-powered content solutions for law firms seeking to dominate their local market.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Demo</a></li>
                <li><a href="#" className="hover:text-white">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Status</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Barrister Booster. All rights reserved. | barristerbooster.com</p>
          </div>
        </div>
      </footer>
    </div>
  )
}