import Image from 'next/image';
import { services, reviews } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Star, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import ServiceCard from '@/components/service-card';

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const service = services.find(s => s.id === params.id);
  
  if (!service) {
    notFound();
  }

  const seller = service.seller;
  const serviceReviews = reviews.filter(r => r.serviceId === service.id);
  const otherServicesFromSeller = services.filter(s => s.seller.id === seller.id && s.id !== service.id).slice(0, 2);

  return (
    <div className="container py-12">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
          <div className="flex items-center gap-2 mb-6 text-sm">
            <Link href={`/profile/${seller.username}`} className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={seller.avatarUrl} alt={seller.name} />
                <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-semibold hover:underline">{seller.name}</span>
            </Link>
            <Separator orientation="vertical" className="h-5" />
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
              <span className="font-bold text-yellow-600">{service.rating.toFixed(1)}</span>
              <span className="ml-1 text-muted-foreground">({service.reviewsCount} Reviews)</span>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden mb-8 shadow-lg">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
            />
          </div>

          <h2 className="text-2xl font-bold mb-4">About This Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            I will design a modern, unique, and professional logo for your business. With over 10 years of experience in the design industry, I am passionate about helping businesses establish a strong visual identity. My process is collaborative and focused on delivering a result that you love and that resonates with your target audience.
          </p>

          <Separator className="my-8" />
          
          <h2 className="text-2xl font-bold mb-6">More Services by <Link className="text-primary hover:underline" href={`/profile/${seller.username}`}>{seller.name}</Link></h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {otherServicesFromSeller.map(s => <ServiceCard key={s.id} service={s}/>)}
          </div>
          

          <Separator className="my-8" />

          {/* Reviews Section */}
          <h2 className="text-2xl font-bold mb-4">What people are saying</h2>
          <div className="space-y-6">
            {serviceReviews.length > 0 ? serviceReviews.map(review => (
              <div key={review.id} className="flex gap-4">
                <Avatar>
                  <AvatarImage src={review.author.avatarUrl} />
                  <AvatarFallback>{review.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{review.author.name}</p>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="font-bold">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-1">{review.comment}</p>
                  <p className="text-xs text-muted-foreground mt-2">{review.createdAt}</p>
                </div>
              </div>
            )) : <p className="text-muted-foreground">No reviews for this service yet.</p>}
          </div>

        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24 shadow-lg">
             <CardContent className="p-0">
               <div className="p-6">
                 <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-lg font-semibold">Standard Package</h3>
                  <span className="text-3xl font-bold">${service.price}</span>
                 </div>
                <p className="text-muted-foreground mb-4 text-sm">Includes the essentials to get you started.</p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" />2 Logo Concepts</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" />High-Resolution Files</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" />Vector Files</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" />3 Revisions</li>
                </ul>
                <Button size="lg" className="w-full">Continue (${service.price})</Button>
                <Button variant="outline" className="w-full mt-2" asChild>
                  <Link href="/messages">Contact Seller</Link>
                </Button>
               </div>
               <Separator />
                <div className="p-6">
                  <h4 className="font-semibold mb-4">About The Seller</h4>
                    <Link href={`/profile/${seller.username}`} className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={seller.avatarUrl} />
                      </Avatar>
                      <div>
                        <p className="font-bold hover:underline">{seller.name}</p>
                         <div className="flex items-center text-sm">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                            <span>{seller.rating} ({seller.reviewsCount})</span>
                         </div>
                      </div>
                    </Link>
                </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
