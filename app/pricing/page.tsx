import { Check, Star, Crown, ArrowRight, Users, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      period: "forever",
      description: "Perfect for getting started with a basic business listing",
      icon: Users,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
      buttonVariant: "outline" as const,
      features: [
        "Basic business listing",
        "Contact information display",
        "Business hours",
        "Category placement",
        "Search visibility",
        "Mobile-friendly listing",
      ],
      limitations: [
        "No photos or gallery",
        "No featured placement",
        "Limited description (100 words)",
        "No social media links",
        "No customer reviews",
      ],
    },
    {
      name: "Professional",
      price: "$29",
      period: "per month",
      description: "Enhanced visibility and features for growing businesses",
      icon: Star,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      buttonVariant: "default" as const,
      popular: true,
      features: [
        "Everything in Basic",
        "Photo gallery (up to 10 images)",
        "Extended description (500 words)",
        "Social media integration",
        "Customer reviews & ratings",
        "Business verification badge",
        "Priority search placement",
        "Analytics dashboard",
        "Mobile app presence",
      ],
      limitations: [],
    },
    {
      name: "Premium",
      price: "$79",
      period: "per month",
      description: "Maximum exposure and advanced features for established businesses",
      icon: Crown,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      buttonVariant: "default" as const,
      features: [
        "Everything in Professional",
        "Featured homepage placement",
        "Unlimited photo gallery",
        "Video showcase",
        "Advanced analytics",
        "Custom business page URL",
        "Priority customer support",
        "Social media auto-posting",
        "Email marketing integration",
        "Multi-location support",
        "API access for integrations",
      ],
      limitations: [],
    },
  ]

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing is prorated.",
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no setup fees. You only pay the monthly subscription fee for your chosen plan.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal.",
    },
    {
      question: "Can I cancel my subscription?",
      answer:
        "Yes, you can cancel your subscription at any time. Your listing will remain active until the end of your current billing period.",
    },
    {
      question: "Do you offer discounts for annual payments?",
      answer: "Yes, we offer a 20% discount when you pay annually instead of monthly.",
    },
    {
      question: "What happens to my listing if I cancel?",
      answer: "Your listing will be downgraded to the Basic (free) plan, and premium features will be removed.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">IranAfghan Directory</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Home
              </Link>
              <Link href="/directory" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Browse
              </Link>
              <Link href="/pricing" className="text-emerald-600 font-medium">
                Pricing
              </Link>
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 text-balance">Choose Your Business Plan</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
            Get discovered by thousands of customers in the Iranian and Afghan communities across North America
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => {
              const IconComponent = plan.icon
              return (
                <Card
                  key={plan.name}
                  className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${
                    plan.popular ? "ring-2 ring-emerald-500 scale-105" : ""
                  } ${plan.borderColor}`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-emerald-600 text-white text-center py-2 text-sm font-medium">
                      Most Popular
                    </div>
                  )}

                  <CardHeader className={`text-center pb-8 ${plan.bgColor} ${plan.popular ? "pt-12" : "pt-8"}`}>
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-full ${plan.bgColor} border-2 ${plan.borderColor} flex items-center justify-center`}
                    >
                      <IconComponent className={`w-8 h-8 ${plan.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      {plan.price !== "Free" && <span className="text-gray-600 ml-2">/{plan.period}</span>}
                    </div>
                    <p className="text-gray-600 text-sm">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="p-8">
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}

                      {plan.limitations.map((limitation) => (
                        <div key={limitation} className="flex items-start gap-3 opacity-60">
                          <div className="w-5 h-5 flex-shrink-0 mt-0.5 flex items-center justify-center">
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                          </div>
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" variant={plan.buttonVariant} size="lg" asChild>
                      <Link href={plan.price === "Free" ? "/register" : `/checkout?plan=${plan.name.toLowerCase()}`}>
                        {plan.price === "Free" ? "Get Started Free" : `Start ${plan.name} Plan`}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Directory?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of Iranian and Afghan businesses already growing their customer base
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Targeted Audience</h3>
              <p className="text-gray-600">
                Reach Iranian and Afghan communities specifically looking for businesses like yours
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Local Presence</h3>
              <p className="text-gray-600">Strong presence in major cities across Canada and the United States</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Direct Connection</h3>
              <p className="text-gray-600">
                Customers can contact you directly through phone, website, or in-person visits
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">See how businesses like yours are growing</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src="/persian-restaurant-interior.jpg"
                    alt="Shiraz Restaurant"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">Shiraz Persian Restaurant</h4>
                    <p className="text-sm text-gray-600">Toronto, ON</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">(124 reviews)</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Since joining the Professional plan, we've seen a 40% increase in new customers. The photo gallery
                  and reviews feature really help showcase our authentic Persian cuisine."
                </p>
                <p className="text-sm text-gray-600 mt-2">- Ahmad Hosseini, Owner</p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src="/professional-law-office.png"
                    alt="Ariana Legal"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">Ariana Legal Services</h4>
                    <p className="text-sm text-gray-600">Los Angeles, CA</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">(67 reviews)</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "The Premium plan's featured placement has been incredible for our immigration law practice. We're now
                  the go-to legal service for the Afghan community in LA."
                </p>
                <p className="text-sm text-gray-600 mt-2">- Sara Ahmadi, Partner</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our pricing</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Grow Your Business?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of Iranian and Afghan businesses already listed in our directory
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-emerald-900 hover:bg-gray-100">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-emerald-900 bg-transparent"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">IranAfghan Directory</span>
              </div>
              <p className="text-gray-400">Connecting Iranian and Afghan communities across North America.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/directory" className="hover:text-white transition-colors">
                    Browse Businesses
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Businesses</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    List Your Business
                  </a>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white transition-colors">
                    Pricing Plans
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Business Dashboard
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>1-800-DIRECTORY</span>
                </li>
                <li>
                  <span>info@iranafghandirectory.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 IranAfghan Directory. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
