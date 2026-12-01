import { Component, inject } from '@angular/core';
import { SharedTagsComponent } from '../../../shared/components/shared-tags/shared-tags.component';
import { SharedButtonComponent } from '../../../shared/components/shared-button/shared-button.component';
import { IngredientsService } from '../../../core/services/ingredients.service';
import { AllIngredientDetailsInterface, IngredientCardDetailsInterface, IngredientCategoryDetailsInterface, IntgredientsFilterInterface } from '../../../shared/interfaces/ingredients.interface';
import { FormsModule } from '@angular/forms';
import { SharedIngredientCardComponent } from '../../../shared/components/shared-ingredient-card/shared-ingredient-card.component';
import { SharedPaginationComponent } from '../../../shared/components/shared-pagination/shared-pagination.component';
import { Constants } from '../../../shared/components/constants/constants';
import { FooterComponent } from '../../../core/layout/footer/footer.component';
import { AuthenticationRoutingModule } from '../../../core/layout/authentication/authentication-routing.module';

@Component({
  selector: 'app-all-ingredients',
  imports: [SharedTagsComponent, SharedButtonComponent, SharedIngredientCardComponent, SharedPaginationComponent, FooterComponent, FormsModule, AuthenticationRoutingModule],
  templateUrl: './all-ingredients.component.html',
  styleUrl: './all-ingredients.component.css',
})
export class AllIngredientsComponent {
  ingredientService: IngredientsService = inject(IngredientsService);
  constants: Constants = inject(Constants);

  ingredientCategory: IngredientCategoryDetailsInterface[] = [];
  seasonalIngredients: IngredientCardDetailsInterface[] = [];
  totalNumberOfIngredients: number = 0;
  allIngredientList: IngredientCardDetailsInterface[] = [];
  ingredientFilter: IntgredientsFilterInterface = {
    order_by_field: 'created_at',
    order_by_direction: 'desc',
    in_stock_availability: false,
    out_of_stock_availability: false,
    price_range: {
      min: 0,
      max: 1000
    },
    ingredient_category_id: [],
    page_number: 1,
    page_size: this.constants.ingredientsConstants.INGREDIENTS_PER_PAGE
  }

  totalPages: number = 1;
  currentPage: number = 1;

  ngOnInit() {
    this.fetchIngredientCategory();
    this.fetchSeasonalIngredients();
    this.fetchAllIngredients();
  }

  fetchIngredientCategory() {
    this.ingredientService.fetchIngredientCategories().subscribe({
      next: (response: IngredientCategoryDetailsInterface[] | string) => {
        if (typeof response !== 'string') {
          this.ingredientCategory = response;
        }
      }
    });
  }

  fetchSeasonalIngredients() {
    this.ingredientService.fetchSeasonalIngredients().subscribe({
      next: (response: IngredientCardDetailsInterface[] | string) => {
        if (typeof response !== 'string') {
          this.seasonalIngredients = response.slice(0, 4);
        }
      }
    });
  }

  fetchAllIngredients() {
    this.ingredientService.fetchAllIngredients(this.ingredientFilter).subscribe({
      next: (response: AllIngredientDetailsInterface | string) => {
        if (typeof response !== 'string') {
          this.allIngredientList = response.ingredients;
          this.totalNumberOfIngredients = response.total_ingredients;
          this.totalPages = Math.ceil(this.totalNumberOfIngredients / this.constants.ingredientsConstants.INGREDIENTS_PER_PAGE);
        }
      }
    })
  }

  checkFilterApplied(): boolean {
    return this.ingredientFilter.in_stock_availability || this.ingredientFilter.out_of_stock_availability || this.ingredientFilter.price_range.min > 0 || this.ingredientFilter.price_range.max < 1000 || this.ingredientFilter.ingredient_category_id.length > 0 || this.ingredientFilter.order_by_field !== 'created_at' || this.ingredientFilter.order_by_direction !== 'desc';
  }

  applyIngredientCategoryFilter(ingredient_category_id: string) {
    if (this.ingredientFilter.ingredient_category_id.includes(ingredient_category_id)) {
      this.ingredientFilter.ingredient_category_id = this.ingredientFilter.ingredient_category_id.filter(id => id !== ingredient_category_id);
    } else {
      this.ingredientFilter.ingredient_category_id.push(ingredient_category_id);
    }
    this.fetchAllIngredients();
  }

  categoryFilterApplied(ingredient_category_id: string): boolean {
    return !!this.ingredientFilter.ingredient_category_id.includes(ingredient_category_id);
  }

  changeSelectedPage(page: number) {
    this.currentPage = page;
    this.ingredientFilter.page_number = this.currentPage;
    this.fetchAllIngredients();
  }
}
