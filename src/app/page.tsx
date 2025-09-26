import { getDinoData } from "@/app/actions/get-dino-data";
import DinoExplorer from "@/components/dino-explorer";

export default async function Home() {
  const initialDinos = await getDinoData();
  
  return <DinoExplorer initialDinos={initialDinos} />;
}
