import { ResourceCard, Resource } from "@/components/ResourceCard";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  // Mock data for the public page until Supabase is connected
  const mockResources: Resource[] = [
    {
      id: "1",
      title: "Next.js App Router Documentation",
      link: "https://nextjs.org/docs/app",
      category: "Next.js",
      image_url: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: "2",
      title: "Shadcn UI Components Guide",
      link: "https://ui.shadcn.com/",
      category: "UI/UX",
      image_url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: "3",
      title: "Supabase Crash Course",
      link: "https://supabase.com/docs",
      category: "Database",
      image_url: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: "4",
      title: "Tailwind CSS Tutorial",
      link: "https://tailwindcss.com/docs",
      category: "CSS",
      image_url: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Discover Study <span className="text-primary">Resources</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Explore a curated list of study materials added by students. 
          Login to manage your personal list and contribute to the community.
        </p>
        <div className="pt-4 flex gap-4">
          <Link href="/login">
            <Button size="lg" className="rounded-full px-8">Get Started</Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline" className="rounded-full px-8 gap-2">
              <PlusCircle className="w-4 h-4" />
              Add Resource
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
      
      {mockResources.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <p>No resources found. Be the first to add one!</p>
        </div>
      )}
    </div>
  );
}
