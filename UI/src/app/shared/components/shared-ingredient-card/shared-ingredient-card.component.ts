import { Component, inject, input } from '@angular/core';
import { SharedButtonComponent } from '../shared-button/shared-button.component';
import { IngredientCardDetailsInterface } from '../../interfaces/ingredients.interface';
import { CartService } from '../../../core/services/cart.service';
import { UpdateCartRequest } from '../../interfaces/cart.interface';

@Component({
  selector: 'shared-ingredient-card',
  imports: [SharedButtonComponent],
  templateUrl: './shared-ingredient-card.component.html',
  styleUrl: './shared-ingredient-card.component.css',
})
export class SharedIngredientCardComponent {
  private cartService: CartService = inject(CartService);

  ingredientDetails = input<IngredientCardDetailsInterface | null>(null);

  addIngredientToCart() {
    const cartDetails: UpdateCartRequest = {
      recipe_in_cart: null,
      ingredients_in_cart: [{
        cart_id: this.cartService.fetchCartDetailsFromCookie()?.cart_id ?? '',
        ingredient_id: this.ingredientDetails()?.ingredient_id ?? '',
        quantity: 1,
        price: this.ingredientDetails()?.price ?? 0,
        recipe_id: null
      }]
    };
    this.cartService.updateCartDetails(cartDetails);
  }

  removeIngredientFromCart() {
    const cartDetails: UpdateCartRequest = {
      recipe_in_cart: null,
      ingredients_in_cart: [{
        cart_id: this.cartService.fetchCartDetailsFromCookie()?.cart_id ?? '',
        ingredient_id: this.ingredientDetails()?.ingredient_id ?? '',
        quantity: 0,
        price: this.ingredientDetails()?.price ?? 0,
        recipe_id: null
      }]
    };
    this.cartService.updateCartDetails(cartDetails);
  }

  checkIngredientExistsInCart(): boolean {
    const cartDetails = this.cartService.fetchCartDetailsFromCookie();
    if (!cartDetails || !this.ingredientDetails()) {
      return false;
    }
    return cartDetails.ingredients_in_cart.some((ingredient) => ingredient.ingredient_id === this.ingredientDetails()?.ingredient_id);
  }
}
