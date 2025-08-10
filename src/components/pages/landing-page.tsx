"use client"

import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import {
  Droplets,
  Sprout,
  CloudRain,
  Users,
  MessageSquare,
  CheckCircle,
  MapPin,
  Brain,
  FlaskConical,
  ArrowRight,
  Star,
  TrendingUp,
  Shield,
  Smartphone,
  BarChart3,
} from "lucide-react"

interface LandingPageProps {
  onNavigateToDashboard: () => void
}

import logo from "../../assets/logo.jpg"

export default function LandingPage({ onNavigateToDashboard }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Droplets className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">SmartIrrigate</h1>
                <p className="text-xs text-gray-500">Ethiopian Smart Farming</p>
              </div>
            </div>
            <Button
              onClick={onNavigateToDashboard}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full"
            >
              Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-white"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600&text=Ethiopian+Farm+Landscape')] bg-cover bg-center opacity-5"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-100">🌱 AI-Powered Agriculture</Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Grow More,
                <span className="text-green-600"> Worry Less</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Transform your farm with AI-powered irrigation recommendations. Save water, increase yields, and farm
                with confidence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={onNavigateToDashboard}
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Start Growing Smarter
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 rounded-full bg-transparent"
                >
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Free to start
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Works offline
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  SMS support
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl p-8 shadow-2xl">
                <img
                  src={logo}
                  alt="Smart Irrigation Dashboard"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
                <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg">
                  <Droplets className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">1,247+</div>
              <p className="text-gray-600">Active Farmers</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">94.2%</div>
              <p className="text-gray-600">Accuracy Rate</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">35%</div>
              <p className="text-gray-600">Water Savings</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">28%</div>
              <p className="text-gray-600">Yield Increase</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800">How It Works</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Simple. Smart. Effective.</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered system makes precision irrigation accessible to every farmer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center h-full">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-3 -right-3 bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Locate Your Farm</h3>
                <p className="text-gray-600 leading-relaxed">
                  Simply tell us your farm's location. Our system automatically accesses local weather, soil data, and
                  satellite imagery specific to your area.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center h-full">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-3 -right-3 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">AI Analysis</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our advanced AI models analyze soil moisture, weather forecasts, crop growth stages, and historical
                  data to predict optimal irrigation timing.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 text-center h-full">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-3 -right-3 bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Get Recommendations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Receive clear, actionable irrigation advice directly to your phone via SMS or app, including when and
                  how much to water.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-800">Features</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Everything You Need to Farm Smart</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Droplets className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Real-time Soil Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Get up-to-date soil moisture levels from satellite data and ground sensors for precise irrigation
                  timing.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                  <CloudRain className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Hyperlocal Weather</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Accurate 7-day weather forecasts specific to your farm location, including rainfall predictions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                  <Sprout className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Crop-Specific Advice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tailored recommendations based on your specific crops, growth stages, and local soil conditions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors">
                  <FlaskConical className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Soil Health Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Understand your soil's nutrient levels (N-P-K, pH) and get recommendations for improvement.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors">
                  <MessageSquare className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle className="text-xl">SMS & App Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Receive timely irrigation alerts and recommendations directly to your mobile phone.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-200 transition-colors">
                  <BarChart3 className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Farm Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Track your irrigation history, water usage, and crop performance with detailed analytics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-orange-100 text-orange-800">Benefits</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Why Farmers Choose SmartIrrigate</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplets className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Save 35% on Water Bills</h3>
                  <p className="text-gray-600">
                    Precise irrigation recommendations help you avoid over-watering, significantly reducing water costs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Increase Yields by 28%</h3>
                  <p className="text-gray-600">
                    Optimal irrigation timing leads to healthier crops and significantly higher harvests.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Reduce Crop Risk</h3>
                  <p className="text-gray-600">
                    Weather-aware recommendations help protect your crops from drought stress and over-watering.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Join 1,247+ Farmers</h3>
                  <p className="text-gray-600">
                    Be part of a growing community of smart farmers across Ethiopia using AI-powered agriculture.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/placeholder.svg?height=500&width=600&text=Happy+Ethiopian+Farmer"
                alt="Happy Ethiopian Farmer"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-800">Testimonials</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">What Farmers Are Saying</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "SmartIrrigate transformed my farm! I'm saving 40% on water costs and my maize yield increased by 35%.
                  The SMS alerts are perfect for my schedule."
                </p>
                <div className="flex items-center">
                  <img
                    src="/placeholder.svg?height=48&width=48&text=AT"
                    alt="Alemayehu Tadesse"
                    className="rounded-full h-12 w-12 mr-4 bg-green-100"
                  />
                  <div>
                    <p className="font-bold text-gray-900">Alemayehu Tadesse</p>
                    <p className="text-sm text-gray-600">Maize Farmer, Oromia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "The weather predictions are incredibly accurate for my area. I can plan my irrigation perfectly, even
                  during unpredictable seasons. Highly recommended!"
                </p>
                <div className="flex items-center">
                  <img
                    src="/placeholder.svg?height=48&width=48&text=TB"
                    alt="Tigist Bekele"
                    className="rounded-full h-12 w-12 mr-4 bg-blue-100"
                  />
                  <div>
                    <p className="font-bold text-gray-900">Tigist Bekele</p>
                    <p className="text-sm text-gray-600">Teff Farmer, Amhara</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "As a coffee farmer, timing is everything. SmartIrrigate helps me water at the perfect moments. My
                  coffee quality has never been better!"
                </p>
                <div className="flex items-center">
                  <img
                    src="/placeholder.svg?height=48&width=48&text=DH"
                    alt="Dawit Haile"
                    className="rounded-full h-12 w-12 mr-4 bg-purple-100"
                  />
                  <div>
                    <p className="font-bold text-gray-900">Dawit Haile</p>
                    <p className="text-sm text-gray-600">Coffee Farmer, SNNP</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Transform Your Farm?</h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            Join over 1,247 Ethiopian farmers who are already growing smarter with AI-powered irrigation. Start your
            journey to higher yields and lower costs today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={onNavigateToDashboard}
              size="lg"
              className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-full bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm opacity-80">
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              No setup fees
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Works on any phone
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              24/7 support
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <Droplets className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">SmartIrrigate</h3>
                  <p className="text-xs text-gray-400">Ethiopian Smart Farming</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Empowering Ethiopian farmers with AI-powered irrigation recommendations for sustainable agriculture.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Training
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} SmartIrrigate Ethiopia. All rights reserved.
            </p>
            <p className="text-sm text-gray-400 mt-4 md:mt-0 italic">"Water Wisely, Harvest Abundantly"</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
