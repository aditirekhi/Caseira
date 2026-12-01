import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { MOCK_INGREDIENT_CATEGORIES, MOCK_INGREDIENT_DETAILS, MOCK_INGREDIENT_SEASONS, MOCK_SEASONAL_INGREDIENT_DETAILS } from '../../mock-data/mock-data';
import { AllIngredientDetailsInterface, IngredientCardDetailsInterface, IngredientCategoryDetailsInterface, IngredientSeasonFilterInterface, IngredientSeasonsInterface, IntgredientsFilterInterface } from '../../shared/interfaces/ingredients.interface';

@Service()
export class IngredientsService {
    fetchIngredientCategories(): Observable<IngredientCategoryDetailsInterface[] | string> {
        return of(MOCK_INGREDIENT_CATEGORIES);
    }

    fetchSeasonalIngredients(seasonFilter: IngredientSeasonFilterInterface | null = null): Observable<IngredientCardDetailsInterface[] | string> {
        return of(MOCK_SEASONAL_INGREDIENT_DETAILS);
    }

    fetchAllIngredients(ingredientFilter: IntgredientsFilterInterface): Observable<AllIngredientDetailsInterface | string> {
        return of(MOCK_INGREDIENT_DETAILS);
    }

    fetchIngredientSeasons(): Observable<IngredientSeasonsInterface[] | string> {
        return of(MOCK_INGREDIENT_SEASONS);
    }
}
