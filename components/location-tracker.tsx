"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { MapPin, Loader2, Share2, AlertCircle, Globe } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface LocationData {
  latitude: number
  longitude: number
  accuracy: number
  timestamp: number
  address?: string
}

export default function LocationTracker() {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [permissionDenied, setPermissionDenied] = useState(false)

  // Function to get current location
  const getCurrentLocation = async () => {
    setLoading(true)
    setError(null)

    try {
      if (!navigator.geolocation) {
        throw new Error("Geolocation is not supported by your browser")
      }

      // Get position from browser
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        })
      })

      const { latitude, longitude, accuracy } = position.coords
      const timestamp = position.timestamp

      // Create location data
      const locationData: LocationData = {
        latitude,
        longitude,
        accuracy,
        timestamp,
      }

      // Try to get address using reverse geocoding
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
          {
            headers: {
              "Accept-Language": "en-US,en;q=0.9",
              "User-Agent": "QuizerWorld Location Tracker",
            },
          },
        )

        if (response.ok) {
          const data = await response.json()
          locationData.address = data.display_name
        }
      } catch (geocodeError) {
        console.error("Error getting address:", geocodeError)
        // Continue without address if geocoding fails
      }

      setLocation(locationData)
      toast({
        title: "Location updated",
        description: "Your current location has been successfully retrieved.",
      })
    } catch (err) {
      console.error("Error getting location:", err)

      if (err instanceof GeolocationPositionError) {
        if (err.code === 1) {
          // Permission denied
          setPermissionDenied(true)
          setError("Location permission denied. Please enable location services.")
        } else if (err.code === 2) {
          setError("Location unavailable. Please try again.")
        } else if (err.code === 3) {
          setError("Location request timed out. Please try again.")
        } else {
          setError(`Error getting location: ${err.message}`)
        }
      } else {
        setError(`Error getting location: ${err instanceof Error ? err.message : "Unknown error"}`)
      }
    } finally {
      setLoading(false)
    }
  }

  // Share location function
  const shareLocation = async () => {
    if (!location) return

    try {
      // Create shareable text
      const shareText = location.address
        ? `I'm at ${location.address}!`
        : `I'm at latitude: ${location.latitude}, longitude: ${location.longitude}!`

      // Create Google Maps URL
      const mapsUrl = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`

      // Use Web Share API if available
      if (navigator.share) {
        await navigator.share({
          title: "My Current Location",
          text: shareText,
          url: mapsUrl,
        })

        toast({
          title: "Location shared",
          description: "Your location has been shared successfully.",
        })
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(`${shareText}\n${mapsUrl}`)

        toast({
          title: "Location copied",
          description: "Your location has been copied to clipboard.",
        })
      }
    } catch (err) {
      console.error("Error sharing location:", err)
      toast({
        title: "Sharing failed",
        description: "Failed to share your location.",
        variant: "destructive",
      })
    }
  }

  // Format timestamp to readable date
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          Where Are You?
        </CardTitle>
        <CardDescription>Share your current location with others</CardDescription>
      </CardHeader>

      <CardContent>
        {permissionDenied && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Permission Denied</AlertTitle>
            <AlertDescription>
              Please enable location services in your browser settings to use this feature.
            </AlertDescription>
          </Alert>
        )}

        {error && !permissionDenied && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {location ? (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h3 className="font-medium">Your Location</h3>
              </div>

              {location.address && <p className="mb-2 text-sm">{location.address}</p>}

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Latitude</p>
                  <p className="font-mono">{location.latitude.toFixed(6)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Longitude</p>
                  <p className="font-mono">{location.longitude.toFixed(6)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Accuracy</p>
                  <p>{location.accuracy.toFixed(1)} meters</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p>{formatTimestamp(location.timestamp)}</p>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  View on Google Maps
                </a>
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={getCurrentLocation} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <MapPin className="mr-2 h-4 w-4" />
                  Update Location
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8">
            <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4 text-center">
              Click the button below to get your current location
            </p>
            <Button
              onClick={getCurrentLocation}
              disabled={loading}
              className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting Location...
                </>
              ) : (
                <>
                  <MapPin className="mr-2 h-4 w-4" />
                  Get My Location
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>

      {location && (
        <CardFooter>
          <Button onClick={shareLocation} className="w-full" variant="secondary">
            <Share2 className="mr-2 h-4 w-4" />
            Share My Location
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
