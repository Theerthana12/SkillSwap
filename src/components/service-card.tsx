import Image from 'next/image';
import Link from 'next/link';
import { Star, Heart } from 'lucide-react';
import { Service } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <Card className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <Link href={`/services/${service.id}`}>
        <div className="relative">
          <Image
            src={service.imageUrl}
            alt={service.title}
            width={600}
            height={400}
            className="aspect-[3/2] w-full object-cover"
            data-ai-hint={service.imageHint}
          />
           <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white/70 hover:bg-white rounded-full h-8 w-8">
              <Heart className="h-4 w-4 text-gray-700"/>
            </Button>
        </div>
      </Link>
      <CardContent className="p-4 flex flex-col h-[180px]">
        <div className="flex items-center mb-2">
          <Avatar className="h-6 w-6 mr-2">
            <AvatarImage src={service.seller.avatarUrl} alt={service.seller.name} />
            <AvatarFallback>{service.seller.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <Link href={`/profile/${service.seller.username}`} className="text-sm font-medium hover:underline truncate">
            {service.seller.name}
          </Link>
        </div>
        <Link href={`/services/${service.id}`} className="block text-base font-semibold text-foreground hover:text-primary mb-2 min-h-[48px] flex-grow">
          {service.title}
        </Link>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
          <span className="font-bold text-yellow-600">{service.rating.toFixed(1)}</span>
          <span className="ml-1">({service.reviewsCount})</span>
        </div>
        <div className="flex justify-between items-center border-t pt-3">
          <span className="text-xs text-muted-foreground">STARTING AT</span>
          <span className="text-lg font-bold text-foreground">${service.price}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
