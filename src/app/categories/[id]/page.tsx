import ServiceCard from '@/components/service-card';
import { services, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function CategoryPage({ params }: { params: { id: string } }) {
  const category = categories.find(c => c.id === params.id);

  if (!category) {
    notFound();
  }

  const categoryServices = services.filter(s => s.category === category.name);

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-2">
        {category.name}
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        Discover top-rated professionals in {category.name}.
      </p>

      <div className="flex justify-between items-center mb-6">
        <span className="text-muted-foreground">{categoryServices.length} services available</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Sort by <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Best selling</DropdownMenuItem>
            <DropdownMenuItem>Newest arrivals</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categoryServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
        {categoryServices.length === 0 && (
          <p className="text-muted-foreground col-span-full text-center py-16">No services found in this category yet.</p>
        )}
      </div>
    </div>
  );
}
