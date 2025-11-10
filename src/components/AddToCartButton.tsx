'use client';

import { useCart } from '@/context/CartContext';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddToCartButtonProps {
  product: Product;
  showText?: boolean;
}

export function AddToCartButton({ product, showText = false }: AddToCartButtonProps) {
  const { dispatch } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast({
      title: 'Added to cart!',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Button onClick={handleAddToCart} aria-label="Add to cart">
      <ShoppingCart className="h-5 w-5" />
      {showText && <span className="ml-2">Add to Cart</span>}
    </Button>
  );
}