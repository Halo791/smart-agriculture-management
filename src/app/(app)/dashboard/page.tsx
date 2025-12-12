'use client';
import Link from 'next/link';
import { AlertCircle, ArrowUpRight, Leaf, Zap } from 'lucide-react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { mockFarms } from '@/lib/data';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const waterUsageData = [
    { date: 'Mon', usage: 4000 },
    { date: 'Tue', usage: 3000 },
    { date: 'Wed', usage: 2000 },
    { date: 'Thu', usage: 2780 },
    { date: 'Fri', usage: 1890 },
    { date: 'Sat', usage: 2390 },
    { date: 'Sun', usage: 3490 },
];
const chartConfig: ChartConfig = {
    usage: {
      label: 'Water Usage (L)',
      color: 'hsl(var(--primary))',
    },
};

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Welcome to AgriInsight Pro</CardTitle>
                <CardDescription>
                    Here is a summary of your farms and today's recommendations.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Low Moisture Alert!</AlertTitle>
                    <AlertDescription>
                        Soil moisture in Green Valley is critical. Recommended to irrigate immediately.
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Today's Recommendation
                </CardTitle>
                <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Irrigate 500L</div>
                <p className="text-xs text-muted-foreground">
                    Confidence: 87%
                </p>
            </CardContent>
            <CardFooter>
                 <Button className="w-full">Apply</Button>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Active Devices
                </CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">4 / 5</div>
                <p className="text-xs text-muted-foreground">
                    1 device is offline
                </p>
            </CardContent>
             <CardFooter>
                 <Button variant="outline" className="w-full" asChild>
                    <Link href="/control">Manage Devices</Link>
                </Button>
            </CardFooter>
        </Card>

        <div className="grid gap-4 md:gap-8 lg:col-span-4 lg:grid-cols-3">
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Water Usage (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                        <LineChart data={waterUsageData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                             <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                            <Tooltip content={<ChartTooltipContent />} />
                            <Line dataKey="usage" type="monotone" stroke="var(--color-usage)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Farms Overview</CardTitle>
                    <CardDescription>
                        Summary of your registered farms.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                    {mockFarms.map(farm => (
                        <div key={farm.id} className="flex items-center gap-4">
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none">{farm.name}</p>
                                <p className="text-sm text-muted-foreground">{farm.crop_type}</p>
                            </div>
                            <Button asChild variant="outline" size="sm" className="ml-auto">
                                <Link href={`/farms/${farm.id}`}>
                                    View <ArrowUpRight className="h-4 w-4 ml-1" />
                                </Link>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
