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
import Link from 'next/link';

export default function BrowsePage() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-4">Explore All Services</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Find the right talent to get your project done.
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <Button key={cat.id} variant="outline" asChild>
            <Link href={`/categories/${cat.id}`}>{cat.name}</Link>
          </Button>
        ))}
      </div>

      <div className="flex justify-between items-center mb-6">
        <span className="text-muted-foreground">{services.length} services available</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Sort by <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Best selling</DropdownMenuItem>
            <DropdownMenuItem>Newest arrivals</DropdownMenuItem>
            <DropdownMenuItem>Price: low to high</DropdownMenuItem>
            <DropdownMenuItem>Price: high to low</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
