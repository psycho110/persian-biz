"use client"

import { useState } from "react"
import { Search, MapPin, Star, Phone, Clock, Grid, List, Map } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import InteractiveMap from "@/components/interactive-map"
import Link from "next/link"

export default function DirectoryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCity, setSelectedCity] = useState("all")
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null)

  const businesses = [
    {
      id: 1,
      name: "Shiraz Persian Restaurant",
      category: "Restaurant",
      location: "Toronto, ON",
      address: "123 Yonge Street, Toronto, ON M5C 1W4",
      rating: 4.8,
      reviews: 124,
      image: "/persian-restaurant-interior.jpg",
      phone: "(416) 555-0123",
      website: "www.shirazrestaurant.ca",
      hours: "Mon-Sun: 11:00 AM - 10:00 PM",
      description: "Authentic Persian cuisine with traditional recipes passed down through generations.",
      featured: true,
      verified: true,
      lat: 43.6532,
      lng: -79.3832,
    },
    {
      id: 2,
      name: "Kabul Market",
      category: "Grocery Store",
      location: "Vancouver, BC",
      address: "456 Main Street, Vancouver, BC V6A 2T7",
      rating: 4.6,
      reviews: 89,
      image: "/afghan-grocery-store.jpg",
      phone: "(604) 555-0456",
      website: "www.kabulmarket.ca",
      hours: "Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 8:00 PM",
      description: "Your one-stop shop for Afghan and Middle Eastern groceries, spices, and specialty items.",
      featured: false,
      verified: true,
      lat: 49.2827,
      lng: -123.1207,
    },
    {
      id: 3,
      name: "Ariana Legal Services",
      category: "Legal Services",
      location: "Los Angeles, CA",
      address: "789 Wilshire Blvd, Los Angeles, CA 90017",
      rating: 4.9,
      reviews: 67,
      image: "/professional-law-office.png",
      phone: "(213) 555-0789",
      website: "www.arianalegal.com",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM",
      description: "Experienced immigration and family law attorneys serving the Iranian and Afghan communities.",
      featured: true,
      verified: true,
      lat: 34.0522,
      lng: -118.2437,
    },
    {
      id: 4,
      name: "Pamir Auto Repair",
      category: "Automotive",
      location: "New York, NY",
      address: "321 Queens Blvd, Queens, NY 11375",
      rating: 4.5,
      reviews: 156,
      image: "/placeholder.svg?key=auto1",
      phone: "(718) 555-0321",
      website: "www.pamirauto.com",
      hours: "Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM",
      description: "Professional automotive repair and maintenance services with honest pricing.",
      featured: false,
      verified: true,
      lat: 40.7128,
      lng: -74.006,
    },
    {
      id: 5,
      name: "Saffron Beauty Salon",
      category: "Beauty & Wellness",
      location: "Toronto, ON",
      address: "654 Bloor Street, Toronto, ON M6G 1K4",
      rating: 4.7,
      reviews: 203,
      image: "/placeholder.svg?key=beauty1",
      phone: "(416) 555-0654",
      website: "www.saffronbeauty.ca",
      hours: "Tue-Sat: 10:00 AM - 7:00 PM",
      description: "Full-service beauty salon specializing in Persian and Afghan beauty traditions.",
      featured: false,
      verified: true,
      lat: 43.6629,
      lng: -79.4194,
    },
    {
      id: 6,
      name: "Hindukush Travel Agency",
      category: "Travel Services",
      location: "Vancouver, BC",
      address: "987 Commercial Drive, Vancouver, BC V5L 3X1",
      rating: 4.4,
      reviews: 78,
      image: "/placeholder.svg?key=travel1",
      phone: "(604) 555-0987",
      website: "www.hindukushtravel.ca",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM, Sat: 10:00 AM - 4:00 PM",
      description: "Specialized travel services for trips to Iran, Afghanistan, and surrounding regions.",
      featured: false,
      verified: false,
      lat: 49.2606,
      lng: -123.0693,
    },
  ]

  const categories = [
    "Restaurant",
    "Grocery Store",
    "Legal Services",
    "Automotive",
    "Beauty & Wellness",
    "Travel Services",
    "Healthcare",
    "Real Estate",
    "Education",
    "Financial Services",
  ]

  const cities = [
    "Toronto, ON",
    "Vancouver, BC",
    "Los Angeles, CA",
    "New York, NY",
    "Montreal, QC",
    "Calgary, AB",
    "San Francisco, CA",
    "Chicago, IL",
  ]

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || business.category === selectedCategory
    const matchesCity = selectedCity === "all" || business.location === selectedCity

    return matchesSearch && matchesCategory && matchesCity
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">IranAfghan Directory</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Home
              </Link>
              <Link href="/directory" className="text-emerald-600 font-medium">
                Browse
              </Link>
              <Link href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Categories
              </Link>
              <Link href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Cities
              </Link>
              <Button variant="outline" size="sm">
                List Your Business
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search businesses, services, or keywords..."
                className="pl-10 h-12 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-48 h-12">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full lg:w-48 h-12">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredBusinesses.length} of {businesses.length} businesses
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">View:</span>
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
              <Button variant={viewMode === "map" ? "default" : "outline"} size="sm" onClick={() => setViewMode("map")}>
                <Map className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {viewMode === "map" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map */}
            <div className="lg:col-span-2">
              <InteractiveMap
                businesses={filteredBusinesses}
                selectedBusiness={selectedBusiness}
                onBusinessSelect={setSelectedBusiness}
                height="600px"
              />
            </div>

            {/* Business List Sidebar */}
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {filteredBusinesses.map((business) => (
                <Card
                  key={business.id}
                  className={`cursor-pointer transition-all ${
                    selectedBusiness?.id === business.id ? "ring-2 ring-emerald-500 shadow-lg" : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedBusiness(business)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <img
                        src={business.image || "/placeholder.svg"}
                        alt={business.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{business.name}</h3>
                        <Badge variant="outline" className="text-xs mb-1">
                          {business.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate">{business.location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{business.rating}</span>
                          <span className="text-gray-500">({business.reviews})</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredBusinesses.map((business) => (
              <Card
                key={business.id}
                className={`overflow-hidden hover:shadow-lg transition-shadow ${viewMode === "list" ? "flex" : ""}`}
              >
                <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : "h-48"}`}>
                  <img
                    src={business.image || "/placeholder.svg"}
                    alt={business.name}
                    className="w-full h-full object-cover"
                  />
                  {business.featured && <Badge className="absolute top-2 left-2 bg-emerald-600">Featured</Badge>}
                  {business.verified && (
                    <Badge variant="secondary" className="absolute top-2 right-2">
                      Verified
                    </Badge>
                  )}
                </div>
                <CardContent className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg text-gray-900 hover:text-emerald-600 transition-colors">
                      <Link href={`/business/${business.id}`}>{business.name}</Link>
                    </h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{business.rating}</span>
                      <span className="text-gray-500">({business.reviews})</span>
                    </div>
                  </div>

                  <Badge variant="outline" className="mb-2">
                    {business.category}
                  </Badge>

                  <div className="flex items-center gap-1 text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{business.location}</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{business.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{business.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{business.hours}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild className="flex-1">
                      <Link href={`/business/${business.id}`}>View Details</Link>
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredBusinesses.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No businesses found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or browse all categories.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setSelectedCity("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
