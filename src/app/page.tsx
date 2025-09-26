import { getDinoData } from "@/app/actions/get-dino-data";
import DinoExplorer from "@/components/dino-explorer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export default async function Home() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Configuration Error</AlertTitle>
          <AlertDescription>
            Google Maps API key is missing. Please set the{" "}
            <code className="font-mono">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>{" "}
            environment variable.
          </AlertDescription>
        </Alert>
      </div>
    );
  }
  
  const initialDinos = await getDinoData();
  
  return <DinoExplorer initialDinos={initialDinos} apiKey={apiKey} />;
}
