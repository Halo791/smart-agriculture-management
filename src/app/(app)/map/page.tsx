'use client';
import { useState } from 'react';
import { APIProvider, Map, Marker, InfoWindow } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockFarms } from '@/lib/data';
import type { Farm } from '@/lib/types';
import Link from 'next/link';

export default function MapPage() {
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Interactive Map</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Google Maps API key is not configured. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment variables.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="h-[calc(100vh-10rem)]">
        <CardHeader>
            <CardTitle>Interactive Map</CardTitle>
            <CardDescription>View all your farms on the map.</CardDescription>
        </CardHeader>
        <CardContent className="h-full pb-12">
            <APIProvider apiKey={apiKey}>
                <Map
                    defaultCenter={{ lat: 38.9637, lng: -95.7129 }}
                    defaultZoom={4}
                    mapId="agri-insight-map"
                    className='h-full rounded-lg'
                    gestureHandling={'greedy'}
                    disableDefaultUI={true}
                >
                    {mockFarms.map((farm) => (
                        <Marker
                            key={farm.id}
                            position={farm.location}
                            onClick={() => setSelectedFarm(farm)}
                        />
                    ))}

                    {selectedFarm && (
                        <InfoWindow
                            position={selectedFarm.location}
                            onCloseClick={() => setSelectedFarm(null)}
                        >
                            <div className="p-2">
                                <h3 className="font-bold">{selectedFarm.name}</h3>
                                <p className="text-sm text-muted-foreground">{selectedFarm.crop_type}</p>
                                <Button size="sm" asChild className="mt-2 w-full">
                                    <Link href={`/farms/${selectedFarm.id}`}>View Details</Link>
                                </Button>
                            </div>
                        </InfoWindow>
                    )}
                </Map>
            </APIProvider>
        </CardContent>
    </Card>
  );
}
