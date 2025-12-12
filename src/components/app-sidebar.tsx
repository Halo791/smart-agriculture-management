'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppLogo } from '@/components/icons';
import { Button } from './ui/button';
import {
    LayoutDashboard,
    Map,
    Tractor,
    BrainCircuit,
    HardDriveDownload,
    Settings,
    ShieldCheck,
    Bot,
} from 'lucide-react';

const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/map', label: 'Interactive Map', icon: Map },
    { href: '/farms', label: 'My Farms', icon: Tractor },
    { href: '/recommendations', label: 'Recommendations', icon: BrainCircuit },
    { href: '/control', label: 'Device Control', icon: Bot },
    { href: '/data-export', label: 'Data & Export', icon: HardDriveDownload },
];

const adminMenuItems = [
    { href: '/admin', label: 'Admin', icon: ShieldCheck },
]

export function AppSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href));

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/dashboard">
              <AppLogo className="size-6 fill-primary" />
            </Link>
          </Button>
          <div className="flex flex-col">
            <span className="font-semibold tracking-tight text-lg text-sidebar-foreground">AgriInsight Pro</span>
          </div>
          <SidebarTrigger className="ml-auto" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.label}
                >
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
                <SidebarMenuButton
                    asChild
                    isActive={isActive('/settings')}
                    tooltip={"Settings"}
                >
                    <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
