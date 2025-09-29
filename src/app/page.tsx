import Image from 'next/image';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ServiceCard from '@/components/service-card';
import { services, categories } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover -z-10"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 -z-10" />
        <div className="container px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
            Find the perfect freelance services for your business
          </h1>
          <div className="relative max-w-2xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Try 'logo design'"
              className="h-14 w-full rounded-full pl-12 pr-32 text-lg text-foreground"
            />
            <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-10 bg-primary hover:bg-primary/90">
              Search
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="font-semibold mr-2">Popular:</span>
            {['Website Design', 'WordPress', 'Logo Design', 'AI Services'].map(tag => (
              <Button key={tag} variant="outline" size="sm" className="rounded-full bg-transparent border-white text-white hover:bg-white hover:text-black">
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-10">You need it, we've got it</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8">
            {categories.map((category) => (
              <Link href={`/categories/${category.id}`} key={category.id} className="group flex flex-col items-center gap-2 text-center">
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-secondary group-hover:bg-primary transition-colors">
                  <category.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground" />
                </div>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{category.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Popular Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
