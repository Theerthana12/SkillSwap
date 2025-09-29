'use client';

import { useFormContext } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { improveServiceDescription } from '@/ai/flows/improve-service-description';
import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

export function DescriptionImprover() {
  const form = useFormContext();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImproveDescription = async () => {
    setIsLoading(true);
    const description = form.getValues('description');
    const title = form.getValues('title');

    if (!description || !title) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please provide a title and a description before using the AI improver.",
        });
        setIsLoading(false);
        return;
    }

    try {
      const result = await improveServiceDescription({
        description,
        keywords: title, // Using title as keywords for simplicity
        tone: 'professional',
      });
      form.setValue('description', result.improvedDescription, { shouldValidate: true });
      toast({
          title: "Description Improved!",
          description: "Your service description has been enhanced by AI.",
      });
    } catch (e) {
      toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to improve description. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormField
      control={form.control}
      name="description"
      render={({ field }) => (
        <FormItem>
          <div className="flex justify-between items-center mb-2">
            <FormLabel>Service Description</FormLabel>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleImproveDescription}
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {isLoading ? 'Improving...' : 'Improve with AI'}
            </Button>
          </div>
          <FormControl>
            <Textarea
              placeholder="Describe your service in detail..."
              className="min-h-[200px]"
              {...field}
            />
          </FormControl>
          <FormDescription>
            Be as detailed as possible to attract the right buyers.
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
