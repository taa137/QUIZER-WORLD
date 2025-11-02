"use client"

import { useState } from "react"
import LocationTracker from "@/components/location-tracker"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Users, Map } from "lucide-react"

export default function WhereAreYouPage() {
  const [activeTab, setActiveTab] = useState("my-location")

  return (
    <div className="container py-8 md:py-12">
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Where Are You?</h1>
        <p className="text-muted-foreground max-w-2xl">
          Share your current location with friends or find nearby users in the QUIZERWORLD community
        </p>
      </div>

      <Tabs defaultValue="my-location" value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="my-location">
            <MapPin className="mr-2 h-4 w-4" />
            My Location
          </TabsTrigger>
          <TabsTrigger value="nearby">
            <Users className="mr-2 h-4 w-4" />
            Nearby Users
          </TabsTrigger>
          <TabsTrigger value="map">
            <Map className="mr-2 h-4 w-4" />
            Community Map
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-location" className="mt-6">
          <LocationTracker />
        </TabsContent>

        <TabsContent value="nearby" className="mt-6">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium mb-2">Nearby Users</h3>
              <p className="text-muted-foreground text-center mb-6">
                Find other QUIZERWORLD users in your area to connect and learn together
              </p>
              <Button>
                <MapPin className="mr-2 h-4 w-4" />
                Find Nearby Users
              </Button>
              <p className="text-xs text-muted-foreground mt-4">
                This feature requires location permissions and an active account
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map" className="mt-6">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Map className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium mb-2">Community Map</h3>
              <p className="text-muted-foreground text-center mb-6">
                View the global QUIZERWORLD community on an interactive map
              </p>
              <Button>
                <Map className="mr-2 h-4 w-4" />
                Explore Community Map
              </Button>
              <p className="text-xs text-muted-foreground mt-4">This feature is coming soon</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
