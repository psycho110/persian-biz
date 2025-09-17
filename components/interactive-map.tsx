"use client"

import { useState, useEffect } from "react"
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Business {
  id: number
  name: string
  category: string
  location: string
  address: string
  rating: number
  reviews: number
  phone: string
  lat: number
  lng: number
  image?: string
}

interface InteractiveMapProps {
  businesses: Business[]
  selectedBusiness?: Business | null
  onBusinessSelect?: (business: Business) => void
  height?: string
  showControls?: boolean
}

export default function InteractiveMap({
  businesses,
  selectedBusiness,
  onBusinessSelect,
  height = "400px",
  showControls = true,
}: InteractiveMapProps) {
  const [mapCenter, setMapCenter] = useState({ lat: 43.6532, lng: -79.3832 }) // Toronto default
  const [zoom, setZoom] = useState(10)
  const [mapStyle, setMapStyle] = useState<"roadmap" | "satellite">("roadmap")

  // Calculate map bounds to fit all businesses
  useEffect(() => {
    if (businesses.length > 0) {
      const lats = businesses.map((b) => b.lat)
      const lngs = businesses.map((b) => b.lng)
      const centerLat = (Math.max(...lats) + Math.min(...lats)) / 2
      const centerLng = (Math.max(...lngs) + Math.min(...lngs)) / 2
      setMapCenter({ lat: centerLat, lng: centerLng })
    }
  }, [businesses])

  const handleMarkerClick = (business: Business) => {
    onBusinessSelect?.(business)
    setMapCenter({ lat: business.lat, lng: business.lng })
  }

  return (
    <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ height }}>
      {/* Map Background with Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Map Controls */}
      {showControls && (
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <div className="bg-white rounded-lg shadow-lg p-1">
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(zoom + 1, 18))} className="w-8 h-8 p-0">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(zoom - 1, 1))} className="w-8 h-8 p-0">
              <ZoomOut className="w-4 h-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMapStyle(mapStyle === "roadmap" ? "satellite" : "roadmap")}
            className="bg-white"
          >
            <Layers className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Business Markers */}
      <div className="absolute inset-0">
        {businesses.map((business) => {
          // Convert lat/lng to pixel positions (simplified calculation)
          const x = (business.lng - mapCenter.lng) * 100 * zoom + 50
          const y = (mapCenter.lat - business.lat) * 100 * zoom + 50

          return (
            <div
              key={business.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                left: `${Math.max(0, Math.min(100, x))}%`,
                top: `${Math.max(0, Math.min(100, y))}%`,
              }}
              onClick={() => handleMarkerClick(business)}
            >
              {/* Marker Pin */}
              <div className={`relative ${selectedBusiness?.id === business.id ? "z-20" : "z-10"}`}>
                <div
                  className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110 ${
                    selectedBusiness?.id === business.id
                      ? "bg-emerald-600 scale-110"
                      : "bg-emerald-500 hover:bg-emerald-600"
                  }`}
                >
                  <MapPin className="w-4 h-4 text-white" />
                </div>

                {/* Business Info Popup */}
                <div
                  className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 transition-all duration-200 ${
                    selectedBusiness?.id === business.id || "group-hover:opacity-100 group-hover:visible"
                  } ${selectedBusiness?.id === business.id ? "opacity-100 visible" : "opacity-0 invisible"}`}
                >
                  <Card className="w-64 shadow-lg">
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        {business.image && (
                          <img
                            src={business.image || "/placeholder.svg"}
                            alt={business.name}
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm text-gray-900 truncate">{business.name}</h4>
                          <Badge variant="outline" className="text-xs mb-1">
                            {business.category}
                          </Badge>
                          <p className="text-xs text-gray-600 mb-1">{business.location}</p>
                          <div className="flex items-center gap-1 text-xs">
                            <div className="flex items-center">
                              ⭐ <span className="ml-1">{business.rating}</span>
                            </div>
                            <span className="text-gray-500">({business.reviews})</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Center Crosshair */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-4 h-4 border-2 border-gray-400 rounded-full bg-white/50"></div>
      </div>

      {/* Location Info */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg px-3 py-2 text-sm">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-emerald-600" />
          <span className="font-medium">
            {businesses.length} business{businesses.length !== 1 ? "es" : ""} in this area
          </span>
        </div>
      </div>
    </div>
  )
}
