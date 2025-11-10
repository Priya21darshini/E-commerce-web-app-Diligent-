'use client';

import { useCart } from '@/context/CartContext';
import { Button } from './ui/button';
import { Minus, Plus } from 'lucide-react';

interface UpdateQuantityProps {
  productId: string;
  quantity: number;
}

export function UpdateQuantity({ productId, quantity }: UpdateQuantityProps) {
  const { dispatch } = useCart();

  const handleUpdate = (newQuantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity: newQuantity } });
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <Button
        variant="outline"
        size="icon"
        className="h-7 w-7"
        onClick={() => handleUpdate(quantity - 1)}
      >
        <Minus className="h-3 w-3" />
      </Button>
      <span className="w-6 text-center text-sm font-medium">{quantity}</span>
      <Button
        variant="outline"
        size="icon"
        className="h-7 w-7"
        onClick={() => handleUpdate(quantity + 1)}
      >
        <Plus className="h-3 w-3" />
      </Button>
    </div>
  );
}