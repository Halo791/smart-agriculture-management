'use client';

import * a React from "react"
import { Calendar as CalendarIcon } from "lucide-react"
import { addDays, format } from "date-fns"
import type { DateRange } from "react-day-picker"

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { mockFarms } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"


export default function DataExportPage() {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(new Date().setDate(new Date().getDate() - 30)),
        to: new Date(),
      })

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Data Export</CardTitle>
                <CardDescription>
                    Download raw sensor data and recommendations for your research and analysis.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Farm</label>
                    <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a farm" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="all">All Farms</SelectItem>
                        {mockFarms.map((farm) => (
                            <SelectItem key={farm.id} value={farm.id}>
                            {farm.name}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Date range</label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            id="date"
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                            )}
                            >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                <>
                                    {format(date.from, "LLL dd, y")} -{" "}
                                    {format(date.to, "LLL dd, y")}
                                </>
                                ) : (
                                format(date.from, "LLL dd, y")
                                )
                            ) : (
                                <span>Pick a date</span>
                            )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={date?.from}
                            selected={date}
                            onSelect={setDate}
                            numberOfMonths={2}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Data Type</label>
                    <Select defaultValue="sensor">
                        <SelectTrigger>
                            <SelectValue placeholder="Select data type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="sensor">Sensor Readings</SelectItem>
                            <SelectItem value="recommendations">AI Recommendations</SelectItem>
                            <SelectItem value="irrigation_logs">Irrigation Logs</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                 <Button className="w-full">Download CSV</Button>
            </CardContent>
        </Card>
    );
}
