import { users, services, reviews } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Star, MapPin, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ServiceCard from '@/components/service-card';
import { SkillRecommender } from '@/components/ai/skill-recommender';
import Link from 'next/link';

export default function ProfilePage({ params }: { params: { username: string } }) {
  const user = users.find(u => u.username === params.username);

  if (!user) {
    notFound();
  }

  const userServices = services.filter(s => s.seller.id === user.id);
  const userReviews = reviews.filter(r => userServices.some(s => s.id === r.serviceId));

  return (
    <div className="bg-secondary/50">
      <div className="container py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="text-center p-6 sticky top-24">
              <Avatar className="h-24 w-24 mx-auto mb-4 border-2 border-primary">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">@{user.username}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold">{user.rating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">({user.reviewsCount})</span>
              </div>
              <Button className="mt-4 w-full" asChild>
                <Link href="/messages">Contact Me</Link>
              </Button>
            </Card>
            <Card className="mt-4">
                <CardHeader>
                    <CardTitle className="text-lg">Stats</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-3">
                    <div className="flex items-center"><MapPin className="h-4 w-4 mr-2"/>From: USA</div>
                    <div className="flex items-center"><Briefcase className="h-4 w-4 mr-2"/>Member Since: 2022</div>
                </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-3">
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{user.bio}</p>
                </CardContent>
            </Card>
            
            <div className="mb-8">
              <SkillRecommender 
                userProfile={user.bio}
                offeredServices={userServices.map(s => s.title).join(', ')}
              />
            </div>

            <Tabs defaultValue="services" className="bg-card p-4 rounded-lg">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="services">Services ({userServices.length})</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({userReviews.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="services" className="mt-6">
                <div className="grid sm:grid-cols-2 gap-6">
                    {userServices.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {userReviews.map(review => (
                    <Card key={review.id}>
                      <CardContent className="p-4">
                        <div className="flex gap-4">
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
                      </CardContent>
                    </Card>
                  ))}
                   {userReviews.length === 0 && (
                        <div className="text-center py-10">
                            <p className="text-muted-foreground">This user has not received any reviews yet.</p>
                        </div>
                   )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
