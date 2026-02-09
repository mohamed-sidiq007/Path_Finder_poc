
"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { logout } from "@/store/reducers/authReducer";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import NotifyPage from "./notification/notify";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Home,
  Calendar,
  MessageSquare,
  DollarSign,
  Clock,
  LogOut,
  User2,
} from "lucide-react";
import { User } from "@/types/users";
import { useEffect, useState } from "react";

type Props = Readonly<{
  users: User | null;
}>;

export function EducatorNav({ users }: Props) {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // added for  hydration errors

  if (!user) return null;

  const handleLogout = () => {
    dispatch(logout());
    router.push("/");
  };

  const navItems = [
    { href: "/educator/dashboard", label: "Dashboard", icon: Home },
    { href: "/educator/sessions", label: "Sessions", icon: Calendar },
    { href: "/educator/chat", label: "Chat", icon: MessageSquare },
    { href: "/educator/availability", label: "Availability", icon: Clock },
    { href: "/educator/earnings", label: "Earnings", icon: DollarSign },
  ];

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/educator/dashboard" className="text-xl font-bold">
              Pathfinder
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Button
                    key={item.href}
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    asChild
                  >
                    <Link href={item.href} className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
  {/* 🔔 Bell icon */}
  <NotifyPage />

  {/* 👤 Avatar dropdown */}
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="h-10 w-10 rounded-full">
        <Avatar>
          <AvatarImage
            src={users?.avatar_path || "/student-black-boy.svg"}
            alt={users?.first_name}
          />
          <AvatarFallback>
            {users?.first_name?.charAt(0)}
          </AvatarFallback>
        </Avatar>
      </Button>
    </DropdownMenuTrigger>

    <DropdownMenuContent align="end">
      <DropdownMenuLabel>
        <div className="flex flex-col space-y-1">
          <p className="text-sm font-medium">
            {users?.first_name} {users?.last_name}
          </p>
          <p className="text-xs text-muted-foreground">
            {users?.email}
          </p>
        </div>
      </DropdownMenuLabel>

      <DropdownMenuSeparator />

      <DropdownMenuItem asChild>
        <Link href="/educator/profile" className="flex items-center">
          <User2 className="mr-2 h-4 w-4" />
          Profile
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem onClick={handleLogout}>
        <LogOut className="mr-2 h-4 w-4" />
        Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</div>


        </div>
      </div>
    </nav>
  );
}
