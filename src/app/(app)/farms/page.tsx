import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockFarms } from '@/lib/data';

export default function FarmsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Farms</CardTitle>
                <CardDescription>A list of all your registered farms.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Farm Name</TableHead>
                            <TableHead>Crop</TableHead>
                            <TableHead>Soil Type</TableHead>
                            <TableHead className="text-right">Area (ha)</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockFarms.map((farm) => (
                            <TableRow key={farm.id}>
                                <TableCell className="font-medium">{farm.name}</TableCell>
                                <TableCell>
                                    <Badge variant="outline">{farm.crop_type}</Badge>
                                </TableCell>
                                <TableCell>{farm.soil_type}</TableCell>
                                <TableCell className="text-right">{farm.area_ha}</TableCell>
                                <TableCell className="text-right">
                                    <Button asChild variant="ghost" size="sm">
                                        <Link href={`/farms/${farm.id}`}>
                                            View Details
                                            <ArrowUpRight className="h-4 w-4 ml-2" />
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
