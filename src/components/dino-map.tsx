"use client";

import { Map, AdvancedMarker, InfoWindow, Pin } from '@vis.gl/react-google-maps';
import type { Dinosaur } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DinoIcon } from './dino-icon';

interface DinoMapProps {
  dinos: Dinosaur[];
  selectedDino: Dinosaur | null;
  onMarkerClick: (dino: Dinosaur) => void;
  onCloseClick: () => void;
}

export function DinoMap({ dinos, selectedDino, onMarkerClick, onCloseClick }: DinoMapProps) {
  return (
    <div className="h-full w-full bg-muted">
      <Map
        defaultCenter={{ lat: 20, lng: 0 }}
        defaultZoom={2}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId="b19293183821a3e3" // A dark-themed map style
        className="h-full w-full"
      >
        {dinos.map(dino => (
          <AdvancedMarker
            key={dino.id}
            position={{ lat: dino.lat, lng: dino.lng }}
            onClick={() => onMarkerClick(dino)}
          >
            <div className="group relative cursor-pointer">
              <DinoIcon className="h-8 w-8 text-primary transition-transform group-hover:scale-125 group-hover:animate-pulse" />
            </div>
          </AdvancedMarker>
        ))}

        {selectedDino && (
          <InfoWindow
            position={{ lat: selectedDino.lat, lng: selectedDino.lng }}
            onCloseClick={onCloseClick}
            pixelOffset={[0, -40]}
          >
            <Card className="max-w-xs border-primary">
              <CardHeader className="p-4">
                <CardTitle className="text-base">{selectedDino.species}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm">
                <p><span className="font-semibold">Type:</span> {selectedDino.type}</p>
                <p><span className="font-semibold">Era:</span> {selectedDino.era}</p>
                <p><span className="font-semibold">Location:</span> {selectedDino.location}</p>
              </CardContent>
            </Card>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}
