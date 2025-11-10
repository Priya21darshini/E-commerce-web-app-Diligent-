'use client';

import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface WishlistButtonProps {
  product: Product;
}

export function WishlistButton({ product }: WishlistButtonProps) {
  const { state, dispatch, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const inWishlist = isInWishlist(product.id);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: { id: product.id } });
      toast({
        description: `${product.name} removed from wishlist.`,
      });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
      toast({
        title: 'Added to wishlist!',
        description: `${product.name} has been added to your wishlist.`,
      });
    }
  };

  return (
    <Button 
      onClick={handleToggleWishlist} 
      variant="secondary" 
      size="icon" 
      className="rounded-full bg-white/70 backdrop-blur-sm hover:bg-white"
      aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart className={cn(
        "h-5 w-5 text-primary transition-all",
        inWishlist && "fill-primary"
      )} />
    </Button>
  );
}