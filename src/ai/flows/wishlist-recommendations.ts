'use server';

/**
 * @fileOverview Wishlist recommendations AI agent.
 *
 * - getWishlistRecommendations - A function that handles the product recommendation process based on user wishlist.
 * - WishlistRecommendationsInput - The input type for the getWishlistRecommendations function, expects a list of product descriptions.
 * - WishlistRecommendationsOutput - The return type for the getWishlistRecommendations function, returns a list of recommended products.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WishlistRecommendationsInputSchema = z.object({
  wishlistItems: z
    .array(z.string())
    .describe('A list of product descriptions from the user wishlist.'),
});
export type WishlistRecommendationsInput = z.infer<
  typeof WishlistRecommendationsInputSchema
>;

const WishlistRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .array(z.string())
    .describe('A list of recommended product names based on the wishlist.'),
});
export type WishlistRecommendationsOutput = z.infer<
  typeof WishlistRecommendationsOutputSchema
>;

export async function getWishlistRecommendations(
  input: WishlistRecommendationsInput
): Promise<WishlistRecommendationsOutput> {
  return wishlistRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wishlistRecommendationsPrompt',
  input: {schema: WishlistRecommendationsInputSchema},
  output: {schema: WishlistRecommendationsOutputSchema},
  prompt: `You are an expert shopping assistant. Given the list of items in the user's wishlist, you will recommend other products that they may be interested in. Leverage sales data, sentiment analysis of reviews, and current trends to inform your decision. Only recommend products that are closely related to the user's wishlist items.

Wishlist Items:
{{#each wishlistItems}}- {{{this}}}
{{/each}}
`,
});

const wishlistRecommendationsFlow = ai.defineFlow(
  {
    name: 'wishlistRecommendationsFlow',
    inputSchema: WishlistRecommendationsInputSchema,
    outputSchema: WishlistRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);