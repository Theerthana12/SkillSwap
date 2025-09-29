'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DescriptionImprover } from '@/components/ai/description-improver';
import { categories } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

const serviceFormSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters.'),
  category: z.string({ required_error: 'Please select a category.' }),
  description: z.string().min(50, 'Description must be at least 50 characters.'),
  price: z.coerce.number().min(5, 'Price must be at least $5.'),
  turnaroundTime: z.coerce.number().int().min(1, 'Turnaround time must be at least 1 day.'),
});

type ServiceFormValues = z.infer<typeof serviceFormSchema>;

export default function CreateServicePage() {
    const { toast } = useToast();
  const form = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  function onSubmit(data: ServiceFormValues) {
    console.log(data);
    toast({
        title: "Service Posted!",
        description: "Your new service is now live on SkillSwap.",
    })
  }

  return (
    <div className="container py-12 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Create a New Service</h1>
        <p className="text-muted-foreground mt-2">Fill out the details below to list your service on SkillSwap.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
                <CardTitle>Service Details</CardTitle>
                <CardDescription>This is what buyers will see. Make it count!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., I will design a modern minimalist logo" {...field} />
                    </FormControl>
                    <FormDescription>
                        A catchy title that clearly states what you offer.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle>Description</CardTitle>
                <CardDescription>Use our AI tool to help you write a better description.</CardDescription>
            </CardHeader>
            <CardContent>
              <DescriptionImprover />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle>Pricing & Scope</CardTitle>
                <CardDescription>Set your price and how long it will take to deliver.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Price ($)</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="5" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="turnaroundTime"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Turnaround Time (days)</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="3" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg">Publish Service</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
