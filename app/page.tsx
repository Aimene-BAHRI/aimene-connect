import { siteContent } from "@/data/site";
import { HomeClient } from "@/components/home-client";

export default function HomePage() {
  return <HomeClient content={siteContent} />;
}
