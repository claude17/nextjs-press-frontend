"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  LayoutDashboard,
  Menu,
  User,
  Settings,
  CreditCard,
  LifeBuoy,
  LogOut,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { logout } from "@/service/logout";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { NavbarProps } from "@/lib/types";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "News", href: "/news" },
  { label: "Premium", href: "/premium" },
]

const userMenuItems = [
  { label: "Dashboard", action: "dashboard", icon: LayoutDashboard },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
  // { label: "Billing", href: "/billing", icon: CreditCard },
  // { label: "Support", href: "/support", icon: LifeBuoy },
]



export function Navbar({user}:NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  
  const router = useRouter()
  const handleUserMenuAction = async (action: string) => {

    if (action === "dashboard") {
      if (user.data.profile.role === "USER") {
        router.push("/dashboard")
      }
      else if (user.data.profile.role === "AUTHOR") {
        router.push("/author-dashboard")
      }
      else if (user.data.profile.role === "ADMIN") {
        router.push("/admin-dashboard")
      }
      return
    }

    if(action === "logout"){
        await logout();
        toast.success("User Logged Out Successfully!");
        router.push("/login");
    }
    };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">NEXTJS Press</span>
          </Link>

          {/* Desktop nav links */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right side: user dropdown + mobile toggle */}
        <div className="flex items-center gap-2">
          {
            user.success ? (
                <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Open user menu"
              className="cursor-pointer rounded-full outline-none ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Avatar className="size-9">
                <AvatarImage src="https://github.com/shadcn.png" alt="User avatar" className="grayscale" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="flex flex-col">
                  <span className="text-sm font-medium">{user.data?.profile.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {user.data?.profile.email}
                  </span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              {userMenuItems.map((item) => (
                <DropdownMenuItem key={item.label} className="cursor-pointer">
                  {item.action ? (
                    <button
                      onClick={() => handleUserMenuAction(item.action)}
                      className="flex w-full items-center gap-2"
                    >
                      <item.icon className="size-4" />
                      {item.label}
                    </button>
                  ) : (
                    <Link href={item.href!} className="flex items-center gap-2">
                      <item.icon className="size-4" />
                      {item.label}
                    </Link>
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" className="cursor-pointer"
              onClick={async () => {
                await handleUserMenuAction("logout");
              }}>
                <LogOut className="size-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
            ): <Link href = "/login">
                    <Button className="cursor-pointer">
                        Login
                    </Button>
            </Link>
          }

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      {/* Mobile nav links */}
      {mobileOpen && (
        <nav className="border-t px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
