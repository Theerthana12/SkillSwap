'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getSkillRecommendations } from '@/ai/flows/skill-recommendations';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SkillRecommenderProps {
  userProfile: string;
  offeredServices: string;
}

export function SkillRecommender({ userProfile, offeredServices }: SkillRecommenderProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations([]);
    try {
      const result = await getSkillRecommendations({ userProfile, offeredServices });
      setRecommendations(result.suggestedSkills.split(',').map(s => s.trim()).filter(Boolean));
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          AI Skill Recommender
        </CardTitle>
        <CardDescription>
          Discover new skills to expand your service offerings and attract more clients.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGetRecommendations} disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          {isLoading ? 'Analyzing...' : 'Get Skill Suggestions'}
        </Button>
        {recommendations.length > 0 && (
          <div className="mt-4 p-4 bg-secondary rounded-lg">
            <h4 className="font-semibold mb-2">Suggested Skills:</h4>
            <div className="flex flex-wrap gap-2">
                {recommendations.map((skill, i) => (
                    <div key={i} className="bg-background border rounded-full px-3 py-1 text-sm">{skill}</div>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
