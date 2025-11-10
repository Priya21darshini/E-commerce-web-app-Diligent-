import Link from 'next/link';
import { ShoppingBag, Package } from 'lucide-react';
import { Button } from './ui/button';
import { CartSheet } from './CartSheet';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline inline-block">ShopSphere</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">
            Products
          </Link>
          <Link href="/wishlist" className="transition-colors hover:text-primary">
            Wishlist
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <CartSheet />
        </div>
      </div>
    </header>
  );
}