import { notFound } from "next/navigation"
import { Star, MapPin, Phone, Globe, Mail, Share2, Heart, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import InteractiveMap from "@/components/interactive-map"
import Link from "next/link"

// Mock data - in a real app, this would come from a database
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
    email: "info@shirazrestaurant.ca",
    hours: {
      Monday: "11:00 AM - 10:00 PM",
      Tuesday: "11:00 AM - 10:00 PM",
      Wednesday: "11:00 AM - 10:00 PM",
      Thursday: "11:00 AM - 10:00 PM",
      Friday: "11:00 AM - 11:00 PM",
      Saturday: "11:00 AM - 11:00 PM",
      Sunday: "12:00 PM - 10:00 PM",
    },
    description:
      "Authentic Persian cuisine with traditional recipes passed down through generations. Our family-owned restaurant has been serving the Toronto community for over 15 years, offering a warm atmosphere and exceptional dining experience.",
    features: ["Dine-in", "Takeout", "Delivery", "Catering", "Private Events"],
    languages: ["English", "Farsi", "French"],
    gallery: [
      "/persian-restaurant-interior.jpg",
      "/placeholder.svg?key=gallery1",
      "/placeholder.svg?key=gallery2",
      "/placeholder.svg?key=gallery3",
    ],
    reviewsData: [
      {
        id: 1,
        name: "Sarah M.",
        rating: 5,
        date: "2024-01-15",
        comment: "Amazing food and service! The kebabs were perfectly cooked and the atmosphere is very welcoming.",
      },
      {
        id: 2,
        name: "Ahmad K.",
        rating: 5,
        date: "2024-01-10",
        comment: "Best Persian restaurant in Toronto. Authentic flavors and generous portions. Highly recommended!",
      },
      {
        id: 3,
        name: "Jennifer L.",
        rating: 4,
        date: "2024-01-05",
        comment: "Great food and friendly staff. The rice was exceptional. Will definitely come back.",
      },
    ],
    featured: true,
    verified: true,
    lat: 43.6532,
    lng: -79.3832,
  },
]

export default function BusinessDetailPage({ params }: { params: { id: string } }) {
  const business = businesses.find((b) => b.id === Number.parseInt(params.id))

  if (!business) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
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
              <Link href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">
                Categories
              </Link>
              <Button variant="outline" size="sm">
                List Your Business
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/directory" className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to Directory
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Section */}
            <Card className="overflow-hidden">
              <div className="relative h-64 md:h-80">
                <img
                  src={business.image || "/placeholder.svg"}
                  alt={business.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {business.featured && <Badge className="bg-emerald-600">Featured</Badge>}
                  {business.verified && <Badge variant="secondary">Verified</Badge>}
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="secondary">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{business.name}</h1>
                    <Badge variant="outline" className="mb-2">
                      {business.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{business.address}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xl font-bold">{business.rating}</span>
                    </div>
                    <p className="text-sm text-gray-600">{business.reviewsData.length} reviews</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{business.description}</p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Services & Features</h2>
                <div className="flex flex-wrap gap-2">
                  {business.features.map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Languages Spoken</h2>
                <div className="flex flex-wrap gap-2">
                  {business.languages.map((language) => (
                    <Badge key={language} variant="outline">
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
                <div className="space-y-4">
                  {business.reviewsData.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{review.name}</span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  Write a Review
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium">{business.phone}</p>
                      <p className="text-sm text-gray-600">Phone</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium">{business.website}</p>
                      <p className="text-sm text-gray-600">Website</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium">{business.email}</p>
                      <p className="text-sm text-gray-600">Email</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-6">
                  <Button className="flex-1">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Globe className="w-4 h-4 mr-2" />
                    Website
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Business Hours</h2>
                <div className="space-y-2">
                  {Object.entries(business.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="font-medium">{day}</span>
                      <span className="text-gray-600">{hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Location</h2>
                <InteractiveMap
                  businesses={[business]}
                  selectedBusiness={business}
                  height="250px"
                  showControls={false}
                />
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  Get Directions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
