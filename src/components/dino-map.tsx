"use client";

import 'ol/ol.css';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat } from 'ol/proj';
import { Point } from 'ol/geom';
import Feature from 'ol/Feature';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { Style, Icon } from 'ol/style';
import Overlay from 'ol/Overlay';
import { useEffect, useRef, useState } from 'react';

import type { Dinosaur } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface DinoMapProps {
  dinos: Dinosaur[];
  selectedDino: Dinosaur | null;
  onMarkerClick: (dino: Dinosaur) => void;
  onCloseClick: () => void;
}

const dinoIconSVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="hsl(181 49% 46%)" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"><path d="M14.2 8.15c-.32.4-.69.75-1.12.98-1.55.85-3.32.44-4.3-1.02-.91-1.38-.63-3.23.6-4.47.19-.2.4-.38.62-.55 2.4-1.83 5.38-1.4 7.08.8.8.98 1.13 2.22.95 3.44" /><path d="M5.5 13.5c-1.34.42-2.68.2-3.7-.62-1.4-1.13-1.6-3.05-.68-4.43" /><path d="M12.5 21.5c-1.42.02-2.81-.38-3.93-1.2-2.13-1.55-2.6-4.4-1.02-6.49.1-.13.2-.25.32-.37" /><path d="M19.5 18.5c.32-1.38.03-2.88-.8-3.95-1.18-1.52-3.15-2.1-4.9-1.53" /></svg>`;

export function DinoMap({ dinos, selectedDino, onMarkerClick, onCloseClick }: DinoMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const initialMap = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([0, 20]),
        zoom: 2,
      }),
    });
    setMap(initialMap);
    
    return () => {
      initialMap.setTarget(undefined);
    };
  }, []);

  useEffect(() => {
    if (!map) return;
    
    const clickHandler = (e: any) => {
        let featureFound = false;
        map.forEachFeatureAtPixel(e.pixel, (feature) => {
            if (featureFound) return;
            const dino = (feature as Feature<Point>).get('dino') as Dinosaur;
            if (dino) {
                map.getView().animate({ center: fromLonLat([dino.lng, dino.lat]), zoom: 6, duration: 500 });
                onMarkerClick(dino);
                featureFound = true;
            }
        });
    };
    
    map.on('click', clickHandler);
    
    return () => {
      map.un('click', clickHandler);
    };
  }, [map, onMarkerClick]);


  useEffect(() => {
    if (!map) return;
      
    // Remove existing vector layers to prevent duplicates
    map.getLayers().getArray()
      .filter(layer => layer instanceof VectorLayer)
      .forEach(layer => map.removeLayer(layer));

    const vectorSource = new VectorSource({
        features: dinos.map(dino => {
            const feature = new Feature({
                geometry: new Point(fromLonLat([dino.lng, dino.lat])),
                dino: dino
            });
            feature.setStyle(new Style({
                image: new Icon({
                    src: dinoIconSVG,
                    scale: 1.5,
                })
            }));
            return feature;
        })
    });

    const vectorLayer = new VectorLayer({
        source: vectorSource,
        // Setting a high z-index to ensure it's on top of the base layer
        zIndex: 10
    });

    map.addLayer(vectorLayer);

  }, [map, dinos]);

  useEffect(() => {
    if (!map || !popupRef.current) return;

    // Check if an overlay with this element already exists and remove it
    const existingOverlay = map.getOverlays().getArray().find(overlay => overlay.getElement() === popupRef.current);
    if (existingOverlay) {
        map.removeOverlay(existingOverlay);
    }
    
    const popup = new Overlay({
      element: popupRef.current,
      positioning: 'bottom-center',
      stopEvent: false,
      offset: [0, -30],
    });
    map.addOverlay(popup);

    if (selectedDino) {
      popup.setPosition(fromLonLat([selectedDino.lng, selectedDino.lat]));
    } else {
      popup.setPosition(undefined);
    }
    
    // Cleanup overlay on component unmount
    return () => {
        map.removeOverlay(popup);
    }
  }, [map, selectedDino]);


  return (
    <div className="h-full w-full bg-muted relative">
        <div ref={mapRef} className="h-full w-full" />
        <div ref={popupRef} className="group relative cursor-pointer">
            {selectedDino && (
                <Card className="max-w-xs border-primary">
                    <CardHeader className="p-4">
                        <CardTitle className="text-base">{selectedDino.species}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 text-sm">
                        <p><span className="font-semibold">Type:</span> {selectedDino.type}</p>
                        <p><span className="font-semibold">Era:</span> {selectedDino.era}</p>
                        <p><span className="font-semibold">Location:</span> {selectedDino.location}</p>
                    </CardContent>
                    <button onClick={onCloseClick} className="absolute top-2 right-2 text-foreground/50 hover:text-foreground">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </Card>
            )}
        </div>
    </div>
  );
}
