'use server';

import { getWishlistRecommendations } from '@/ai/flows/wishlist-recommendations';
import type { Product } from './types';
import { revalidatePath } from 'next/cache';

export async function getRecommendationsAction(wishlist: Product[]) {
  try {
    if (wishlist.length === 0) {
      return { success: true, data: [] };
    }
    const wishlistItems = wishlist.map(item => `${item.name}: ${item.description}`);
    const recommendations = await getWishlistRecommendations({ wishlistItems });
    revalidatePath('/wishlist');
    return { success: true, data: recommendations.recommendedProducts };
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return { success: false, error: 'Failed to get recommendations. Please try again later.' };
  }
}