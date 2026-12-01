import { Service, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
    CartDeleteRequest,
    CartDetails,
    CartIngredientMapping,
    CartRecipeMapping,
    UpdateCartRequest
} from '../../shared/interfaces/cart.interface';
import { Constants } from '../../shared/components/constants/constants';
import { CookieService } from './cookie.service';
import { MOCK_CART_DETAILS, MOCK_RECIPE_CARDS } from '../../mock-data/mock-data';

@Service()
export class CartService {
    private constants: Constants = inject(Constants);
    private cookieService: CookieService = inject(CookieService);

    fetchCartDetailsByUserId(): Observable<CartDetails | string> {
        this.constants.primaryLoadingPage.set(true);
        const cartDetails = this.cloneCartDetails(this.cookieService.fetchCartDetailsFromCookie() ?? MOCK_CART_DETAILS);
        this.storeCartDetailsInCookie(cartDetails);
        this.constants.primaryLoadingPage.set(false);
        return of(cartDetails);
    }

    updateCartDetails(payload: UpdateCartRequest): Observable<CartDetails | string> {
        const currentCart = this.cloneCartDetails(this.cookieService.fetchCartDetailsFromCookie() ?? MOCK_CART_DETAILS);
        const recipeInCart = payload.recipe_in_cart === null
            ? currentCart.recipe_in_cart
            : payload.recipe_in_cart.map((item): CartRecipeMapping => {
                const recipe = MOCK_RECIPE_CARDS.find((candidate) => candidate.recipe_id === item.recipe_id);
                const existing = currentCart.recipe_in_cart.find((candidate) => candidate.recipe_id === item.recipe_id);
                return {
                    cart_recipe_id: existing?.cart_recipe_id ?? `mock-cart-recipe-${item.recipe_id}`,
                    recipe_details: existing?.recipe_details ?? {
                        recipe_id: item.recipe_id,
                        recipe_name: recipe?.recipe_name ?? 'Recipe',
                        image_url: recipe?.image_url ?? '',
                        kit_price: recipe?.kit_price ?? item.price,
                        vegetarian: recipe?.vegetarian ?? true,
                        category_id: recipe?.category_id ?? '',
                        region_id: recipe?.region_id ?? ''
                    },
                    cart_id: currentCart.cart_id,
                    recipe_id: item.recipe_id,
                    quantity: item.quantity,
                    price: item.price
                };
            });
        const ingredientsInCart = payload.ingredients_in_cart === null
            ? currentCart.ingredients_in_cart
            : payload.ingredients_in_cart.map((item): CartIngredientMapping => {
                const existing = currentCart.ingredients_in_cart.find((candidate) =>
                    candidate.ingredient_id === item.ingredient_id
                );
                if (!existing) {
                    return {
                        cart_ingredient_id: `mock-cart-ingredient-${item.ingredient_id}`,
                        ingredient_details: {
                            ingredient_id: item.ingredient_id,
                            ingredient_name: item.ingredient_id,
                            ingredient_min_quantity: 1,
                            ingredient_quantity_metric: 'unit',
                            price_per_unit: item.price,
                            image_url: ''
                        },
                        cart_id: currentCart.cart_id,
                        ingredient_id: item.ingredient_id,
                        quantity: item.quantity,
                        price: item.price,
                        recipe_id: item.recipe_id ?? '',
                        recipe_name: ''
                    };
                }
                return {
                    ...existing,
                    cart_id: currentCart.cart_id,
                    quantity: item.quantity,
                    price: item.price,
                    recipe_id: item.recipe_id ?? ''
                };
            });

        const updatedCart: CartDetails = {
            ...currentCart,
            recipe_in_cart: recipeInCart,
            ingredients_in_cart: ingredientsInCart,
            total_amount: this.calculateTotal(recipeInCart, ingredientsInCart)
        };
        this.storeCartDetailsInCookie(updatedCart);
        return of(updatedCart);
    }

    deleteCartItems(payload: CartDeleteRequest): Observable<CartDetails | string> {
        const currentCart = this.cloneCartDetails(this.cookieService.fetchCartDetailsFromCookie() ?? MOCK_CART_DETAILS);
        const recipeIds = payload.recipe_in_cart ?? [];
        const ingredientIds = payload.ingredients_in_cart ?? [];
        const updatedCart: CartDetails = {
            ...currentCart,
            recipe_in_cart: currentCart.recipe_in_cart.filter((recipe) =>
                !recipeIds.includes(recipe.cart_recipe_id) && !recipeIds.includes(recipe.recipe_id)
            ),
            ingredients_in_cart: currentCart.ingredients_in_cart.filter((ingredient) =>
                !ingredientIds.includes(ingredient.cart_ingredient_id) && !ingredientIds.includes(ingredient.ingredient_id)
            )
        };
        updatedCart.total_amount = this.calculateTotal(updatedCart.recipe_in_cart, updatedCart.ingredients_in_cart);
        this.storeCartDetailsInCookie(updatedCart);
        return of(updatedCart);
    }

    fetchCartDetailsFromCookie(): CartDetails | null {
        return this.cookieService.fetchCartDetailsFromCookie();
    }

    checkRecipeExistsInCart(recipeId: string): boolean {
        const cartDetails: CartDetails | null = this.fetchCartDetailsFromCookie();
        return cartDetails?.recipe_in_cart.some((recipe) => recipe.recipe_id === recipeId) ?? false;
    }

    fetchRecipeDetailsInCart(recipeId: string): CartRecipeMapping | null {
        const cartDetails: CartDetails | null = this.fetchCartDetailsFromCookie();
        return cartDetails?.recipe_in_cart.find((recipe) => recipe.recipe_id === recipeId) ?? null;
    }

    private calculateTotal(
        recipes: CartRecipeMapping[],
        ingredients: CartIngredientMapping[]
    ): number {
        return [...recipes, ...ingredients].reduce((total, item) => total + item.price * item.quantity, 0);
    }

    private cloneCartDetails(cartDetails: CartDetails): CartDetails {
        return {
            ...cartDetails,
            recipe_in_cart: cartDetails.recipe_in_cart.map((recipe) => ({
                ...recipe,
                recipe_details: { ...recipe.recipe_details }
            })),
            ingredients_in_cart: cartDetails.ingredients_in_cart.map((ingredient) => ({
                ...ingredient,
                ingredient_details: { ...ingredient.ingredient_details }
            }))
        };
    }

    private storeCartDetailsInCookie(cartDetails: CartDetails | null): void {
        this.cookieService.updateCartDetailsInCookie(cartDetails);
    }
}
