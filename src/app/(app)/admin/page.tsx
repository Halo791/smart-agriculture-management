import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockUsers } from '@/lib/data';
import { MoreHorizontal, User, Bot, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AdminPage() {
    return (
        <Tabs defaultValue="users">
            <div className="flex items-center">
                <TabsList>
                    <TabsTrigger value="users"><User className="mr-2 h-4 w-4" /> User Management</TabsTrigger>
                    <TabsTrigger value="devices"><Bot className="mr-2 h-4 w-4" /> Device Management</TabsTrigger>
                    <TabsTrigger value="settings"><Settings className="mr-2 h-4 w-4" /> Model Settings</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="users" className="mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Users</CardTitle>
                        <CardDescription>Manage your users and their roles.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockUsers.map(user => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{user.role}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>Edit User</DropdownMenuItem>
                                                    <DropdownMenuItem>Change Role</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive focus:text-destructive">Delete User</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="devices" className="mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Devices</CardTitle>
                        <CardDescription>Manage all registered IoT devices.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Device management table coming soon.</p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle>AI Model Parameters</CardTitle>
                        <CardDescription>Configure thresholds and coefficients for the recommendation models.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 max-w-md">
                        <div className="space-y-2">
                           <Label htmlFor="moisture-threshold">Low Moisture Threshold (%)</Label>
                           <Input id="moisture-threshold" defaultValue="20" />
                           <p className="text-sm text-muted-foreground">Trigger for low moisture alerts.</p>
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="crop-coefficient">Default Crop Coefficient (Kc)</Label>
                           <Input id="crop-coefficient" defaultValue="0.85" />
                            <p className="text-sm text-muted-foreground">Used in evapotranspiration calculations.</p>
                        </div>
                        <Button>Save Settings</Button>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    )
}
