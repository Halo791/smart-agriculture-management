'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockFarms, mockHistoricalData, mockRecommendations, mockSensorData } from '@/lib/data';
import { Droplets, Thermometer, Zap, Leaf, Shield, Bot, Clock, BarChart } from 'lucide-react';
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChartContainer, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';

const chartConfig: ChartConfig = {
    moisture: {
      label: 'Soil Moisture (%)',
      color: 'hsl(var(--primary))',
    },
};

export default function FarmDetailPage({ params }: { params: { id: string } }) {
  const farm = mockFarms.find((f) => f.id === params.id);

  if (!farm) {
    return <div>Farm not found</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{farm.name}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Area: {farm.area_ha} ha</span>
            <span>Soil: {farm.soil_type}</span>
            <span>Crop: {farm.crop_type}</span>
        </div>
      </div>
      
      <Tabs defaultValue="realtime">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="realtime"><Bot className="mr-2 h-4 w-4" />Real-time</TabsTrigger>
          <TabsTrigger value="historical"><BarChart className="mr-2 h-4 w-4" />Historical</TabsTrigger>
          <TabsTrigger value="recommendations"><Leaf className="mr-2 h-4 w-4" />Recommendations</TabsTrigger>
          <TabsTrigger value="log"><Clock className="mr-2 h-4 w-4" />Log</TabsTrigger>
        </TabsList>
        <TabsContent value="realtime">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Soil Moisture</CardTitle>
                        <Droplets className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockSensorData.moisture.value}{mockSensorData.moisture.unit}</div>
                        <p className="text-xs text-muted-foreground">Optimal</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Soil Temperature</CardTitle>
                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockSensorData.temperature.value}{mockSensorData.temperature.unit}</div>
                         <p className="text-xs text-muted-foreground">Stable</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conductivity (EC)</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockSensorData.ec.value} {mockSensorData.ec.unit}</div>
                         <p className="text-xs text-muted-foreground">Good nutrient level</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Soil pH</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockSensorData.ph.value}</div>
                        <p className="text-xs text-muted-foreground">Neutral</p>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
        <TabsContent value="historical">
            <Card className="mt-4">
                <CardHeader>
                    <CardTitle>Historical Soil Moisture</CardTitle>
                    <CardDescription>Data from the last 30 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <LineChart data={mockHistoricalData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis 
                                dataKey="timestamp" 
                                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                tickLine={false} 
                                axisLine={false} 
                                tickMargin={8} 
                            />
                             <YAxis 
                                tickLine={false} 
                                axisLine={false} 
                                tickMargin={8}
                                domain={['dataMin - 5', 'dataMax + 5']}
                            />
                            <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                            <Line dataKey="value" name="moisture" type="monotone" stroke="var(--color-moisture)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="recommendations">
            <Card className="mt-4">
                <CardHeader>
                    <CardTitle>Recommendation History</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Irrigation (L)</TableHead>
                                <TableHead>Fertilizer (kg)</TableHead>
                                <TableHead>Confidence</TableHead>
                                <TableHead>Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockRecommendations.map(rec => (
                                <TableRow key={rec.id}>
                                    <TableCell>{rec.date}</TableCell>
                                    <TableCell>{rec.irrigation_volume_l}</TableCell>
                                    <TableCell>{rec.fertilizer_dose_kg}</TableCell>
                                    <TableCell>
                                        <Badge variant={rec.confidence > 0.8 ? 'default' : 'secondary'}>{(rec.confidence * 100).toFixed(0)}%</Badge>
                                    </TableCell>
                                    <TableCell>{rec.reason}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="log">
             <Card className="mt-4">
                <CardHeader>
                    <CardTitle>Activity Log</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Activity log coming soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
