'use client';

import Link from 'next/link';
import { Sparkles, Search, Menu, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { categories } from '@/lib/data';

const Header = () => {
  const isAuthenticated = true; // Mock authentication status

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-headline">SkillSwap</span>
          </Link>
        </div>
        
        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-6">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="font-headline">SkillSwap</span>
              </Link>
              <nav className="flex flex-col gap-4">
                <Link href="/browse" className="font-semibold">Browse</Link>
                <div className="pl-2">
                    {categories.map((cat) => (
                        <Link key={cat.id} href={`/categories/${cat.id}`} className="flex items-center gap-2 py-2 text-muted-foreground hover:text-foreground">
                            <cat.icon className="h-4 w-4" />
                            {cat.name}
                        </Link>
                    ))}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-center">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Find services..."
                className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[320px]"
              />
            </form>
          </div>
          <nav className="hidden md:flex items-center gap-6 ml-6">
            <Link href="/browse" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Browse
            </Link>
             <Link href="/services/create" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Become a Seller
            </Link>
          </nav>
          <div className="flex items-center gap-2 ml-auto">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src="https://picsum.photos/seed/u4/100/100" alt="@dianap" />
                      <AvatarFallback>DP</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">Diana Prince</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        diana.prince@skillswap.com
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href="/profile/dianap">Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/messages">Messages</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost">Log in</Button>
                <Button variant="default" className="bg-primary hover:bg-primary/90">Sign up</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
