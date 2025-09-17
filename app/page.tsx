import { Search, MapPin, Users, Star, Phone, Globe, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  const categories = [
    { name: "Restaurants", icon: "🍽️", count: 245 },
    { name: "Services", icon: "🔧", count: 189 },
    { name: "Retail", icon: "🛍️", count: 156 },
    { name: "Healthcare", icon: "🏥", count: 98 },
    { name: "Education", icon: "📚", count: 67 },
    { name: "Real Estate", icon: "🏠", count: 134 },
  ]

  const cities = [
    { name: "Toronto", businesses: 342, image: "/toronto-skyline.png" },
    { name: "Vancouver", businesses: 298, image: "/vancouver-mountains.jpg" },
    { name: "Los Angeles", businesses: 456, image: "/los-angeles-downtown.jpg" },
    { name: "New York", businesses: 389, image: "/new-york-city-skyline.png" },
  ]

  const featuredBusinesses = [
    {
      name: "Shiraz Persian Restaurant",
      category: "Restaurant",
      location: "Toronto, ON",
      rating: 4.8,
      reviews: 124,
      image: "/persian-restaurant-interior.jpg",
      phone: "(416) 555-0123",
      id: 1,
    },
    {
      name: "Kabul Market",
      category: "Grocery Store",
      location: "Vancouver, BC",
      rating: 4.6,
      reviews: 89,
      image: "/afghan-grocery-store.jpg",
      phone: "(604) 555-0456",
      id: 2,
    },
    {
      name: "Ariana Legal Services",
      category: "Legal Services",
      location: "Los Angeles, CA",
      rating: 4.9,
      reviews: 67,
      image: "/professional-law-office.png",
      phone: "(213) 555-0789",
      id: 3,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">IranAfghan Directory</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/directory" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Browse
              </Link>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Categories
              </a>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Cities
              </a>
              <Link href="/pricing" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Pricing
              </Link>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                About
              </a>
              <Button variant="outline" size="sm" asChild>
                <Link href="/pricing">List Your Business</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white">
            Find Iranian & Afghan Businesses
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-emerald-50 max-w-3xl mx-auto text-pretty">
            Connect with your community. Discover restaurants, services, and professionals across Canada and the United
            States.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-lg p-2 shadow-xl">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input placeholder="What are you looking for?" className="pl-10 border-0 text-gray-900 text-lg h-12" />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input placeholder="Where?" className="pl-10 border-0 text-gray-900 text-lg h-12" />
              </div>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 h-12 px-8" asChild>
                <Link href="/directory">Search</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{category.count} businesses</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Popular Cities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <Card key={city.name} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative h-48">
                  <img
                    src={city.image || "/placeholder.svg"}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{city.name}</h3>
                    <p className="text-sm opacity-90">{city.businesses} businesses</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Featured Businesses</h2>
            <Button variant="outline" className="hidden md:flex items-center gap-2 bg-transparent">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBusinesses.map((business) => (
              <Card key={business.name} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={business.image || "/placeholder.svg"}
                    alt={business.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{business.name}</h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{business.rating}</span>
                    </div>
                  </div>
                  <p className="text-emerald-600 font-medium mb-1">{business.category}</p>
                  <div className="flex items-center gap-1 text-gray-600 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{business.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">{business.phone}</span>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/business/${business.id || 1}`}>View Details</Link>
                    </Button>
                  </div>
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
            Join thousands of Iranian and Afghan businesses already listed in our directory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-emerald-900 hover:bg-gray-100" asChild>
              <Link href="/pricing">List Your Business</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-emerald-900 bg-transparent"
              asChild
            >
              <Link href="/pricing">Learn More</Link>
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
                  <a href="#" className="hover:text-white transition-colors">
                    Browse Businesses
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cities
                  </a>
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
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing Plans
                  </a>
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
                  <Globe className="w-4 h-4" />
                  <span>info@iranafghandirectory.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>1-800-DIRECTORY</span>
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
