'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  requestManualRecommendation,
  type RecommendationOutput,
} from '@/ai/flows/request-manual-recommendation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { mockFarms } from '@/lib/data';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";


const formSchema = z.object({
  farmId: z.string().min(1, 'Please select a farm.'),
  modelPreference: z.string().min(1, 'Please select a model.'),
  reason: z.string().min(10, 'Please provide a reason (min. 10 characters).'),
});

export default function RecommendationsPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      farmId: '',
      modelPreference: '',
      reason: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const recommendation = await requestManualRecommendation(values);
      setResult(recommendation);
       toast({
        title: "Recommendation Generated",
        description: "AI has successfully generated a new recommendation.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate recommendation.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Manual Recommendation Request</CardTitle>
                <CardDescription>
                Generate a new irrigation and fertilization recommendation using AI.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="farmId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Farm</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a farm" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {mockFarms.map((farm) => (
                                <SelectItem key={farm.id} value={farm.id}>
                                {farm.name}
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="modelPreference"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>AI Model</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a model" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="rule-based">Rule-Based</SelectItem>
                                <SelectItem value="ml-v1">Machine Learning v1</SelectItem>
                                <SelectItem value="ml-v2-experimental">ML v2 (Experimental)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Reason for Request</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="e.g., Unusual weather patterns observed, checking crop health..."
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" disabled={loading} className="w-full">
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Generate Recommendation
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Generated Recommendation</CardTitle>
                 <CardDescription>The result will be shown here.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                {!loading && !result && <div className="text-center text-muted-foreground p-8">No recommendation generated yet.</div>}
                {result && (
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold">Irrigation</h4>
                            <p className="text-2xl font-bold text-primary">{result.irrigationVolumeL} Liters</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Fertilizer</h4>
                            <p className="text-2xl font-bold text-primary">{result.fertilizerDoseKg} kg/ha</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Confidence</h4>
                            <p className="text-xl font-bold">{(result.confidence * 100).toFixed(0)}%</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Reasoning</h4>
                            <p className="text-sm text-muted-foreground">{result.reason}</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
