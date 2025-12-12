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
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { mockDevices, mockFarms } from '@/lib/data';
import { Bot } from 'lucide-react';

export default function ControlPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Device Control</CardTitle>
                <CardDescription>Manage and control your connected devices remotely.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Device Type</TableHead>
                            <TableHead>Farm</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Seen</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockDevices.map((device) => {
                            const farm = mockFarms.find(f => f.id === device.farm_id);
                            const isControllable = device.type === 'Pump' || device.type === 'Valve';
                            return (
                                <TableRow key={device.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <Bot className="h-4 w-4 text-muted-foreground" />
                                        {device.type}
                                    </TableCell>
                                    <TableCell>{farm?.name ?? 'Unassigned'}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                device.status === 'online' ? 'default' :
                                                device.status === 'offline' ? 'secondary' :
                                                'destructive'
                                            }
                                        >
                                            {device.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{new Date(device.last_seen).toLocaleString()}</TableCell>
                                    <TableCell className="text-right">
                                        {isControllable ? (
                                             <div className="flex items-center justify-end gap-2">
                                                <Switch id={`switch-${device.id}`} disabled={device.status !== 'online'} />
                                             </div>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">Not Controllable</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
