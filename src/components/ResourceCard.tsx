import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export interface Resource {
  id: string;
  title: string;
  link: string;
  category?: string;
  image_url?: string;
}

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <Avatar className="h-12 w-12 rounded-lg border">
          <AvatarImage src={resource.image_url} alt={resource.title} className="object-cover" />
          <AvatarFallback className="rounded-lg">{resource.title.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1">
          <CardTitle className="line-clamp-2 text-lg">{resource.title}</CardTitle>
          <div className="flex flex-wrap gap-2 pt-1">
            {resource.category && (
              <Badge variant="secondary" className="text-xs">
                {resource.category}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1">
        {/* Placeholder for description if they had one */}
        <p className="text-sm text-muted-foreground line-clamp-3">
          A useful resource for studying and preparation.
        </p>
      </CardContent>

      <CardFooter className="pt-4 border-t mt-auto">
        <a 
          href={resource.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full flex"
        >
          <div className="flex items-center text-sm font-medium text-primary hover:underline gap-1.5 w-full">
            <ExternalLink className="h-4 w-4" />
            Visit Resource
          </div>
        </a>
      </CardFooter>
    </Card>
  );
}
