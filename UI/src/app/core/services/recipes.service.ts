import { Service, inject } from '@angular/core';
import { BehaviorSubject, filter, Observable, of, switchMap, take } from 'rxjs';
import { Router } from '@angular/router';
import {
    IsBookmarkedRecipe,
    IsFavoriteRecipe,
    RecipeAllRequestQueryParams,
    RecipeAllResponse,
    RecipeDetailsInterface,
    RecipeCardInterface,
    ToogleRecipeFavoriteBookmarkStatus
} from '../../shared/interfaces/recipes.interface';
import { Constants } from '../../shared/components/constants/constants';
import { AuthenticationService } from './authentication.service';
import { MOCK_RECIPE_CARDS, MOCK_RECIPE_DETAILS, MOCK_USER_ID } from '../../mock-data/mock-data';

@Service()
export class RecipesService {
    private router: Router = inject(Router);
    private constants: Constants = inject(Constants);
    private authService: AuthenticationService = inject(AuthenticationService);
    private recipeDetailsSubject = new BehaviorSubject<RecipeDetailsInterface | null>(null);
    private favoriteRecipeIds = new Set(
        Object.values(MOCK_RECIPE_DETAILS)
            .filter((recipe) => recipe.is_favorited)
            .map((recipe) => recipe.recipe_id)
    );
    private bookmarkedRecipeIds = new Set(
        Object.values(MOCK_RECIPE_DETAILS)
            .filter((recipe) => recipe.is_bookmarked)
            .map((recipe) => recipe.recipe_id)
    );

    recipeDetails$(): BehaviorSubject<RecipeDetailsInterface | null> {
        return this.recipeDetailsSubject;
    }

    setRecipeDetails(details: RecipeDetailsInterface | null): void {
        this.recipeDetailsSubject.next(details);
    }

    fetchAllRecipes(queryParams: RecipeAllRequestQueryParams): Observable<RecipeAllResponse | string> {
        let recipes = [...MOCK_RECIPE_CARDS];

        if (queryParams.vegetarian && !queryParams.non_vegetarian) {
            recipes = recipes.filter((recipe) => recipe.vegetarian);
        } else if (queryParams.non_vegetarian && !queryParams.vegetarian) {
            recipes = recipes.filter((recipe) => !recipe.vegetarian);
        }
        if (queryParams.category_id?.length) {
            recipes = recipes.filter((recipe) => queryParams.category_id!.includes(recipe.category_id));
        }
        if (queryParams.region_id?.length) {
            recipes = recipes.filter((recipe) => queryParams.region_id!.includes(recipe.region_id));
        }
        recipes = this.sortRecipes(recipes, queryParams.order_by_field, queryParams.order_by_direction);

        const pageSize = Math.max(0, queryParams.page_size);
        const pageNumber = Math.max(1, queryParams.page_number);
        const startIndex = (pageNumber - 1) * pageSize;
        return of({
            recipes: recipes.slice(startIndex, startIndex + pageSize).map((recipe) => ({ ...recipe })),
            total_recipe: recipes.length
        });
    }

    fetchTodaysSpecialRecipe(): Observable<RecipeCardInterface | string> {
        return of({ ...MOCK_RECIPE_CARDS[0] });
    }

    fetchRecipeDetails(recipeId: string): Observable<string> {
        this.constants.primaryLoadingPage.set(true);
        const recipe = MOCK_RECIPE_DETAILS[recipeId];
        if (!recipe) {
            this.constants.primaryLoadingPage.set(false);
            return of(this.constants.GENERIC_ERROR_MESSAGE);
        }

        this.setRecipeDetails({
            ...recipe,
            is_favorited: this.favoriteRecipeIds.has(recipeId),
            is_bookmarked: this.bookmarkedRecipeIds.has(recipeId),
            ingredients: recipe.ingredients.map((group) => ({ ...group })),
            recipe_items: recipe.recipe_items.map((item) => ({ ...item })),
            recipe_directions: { ...recipe.recipe_directions },
            nutrition_details: recipe.nutrition_details.map((details) => ({ ...details }))
        });
        this.constants.primaryLoadingPage.set(false);
        return of('');
    }

    checkIfRecipeIsAddedToFavorites(recipeId: string): Observable<IsFavoriteRecipe | string> {
        return of({ is_favorited: this.favoriteRecipeIds.has(recipeId) });
    }

    checkIfRecipeIsBookmarked(recipeId: string): Observable<IsBookmarkedRecipe | string> {
        return of({ is_bookmarked: this.bookmarkedRecipeIds.has(recipeId) });
    }

    addToFavorites(recipe_id: string): Observable<ToogleRecipeFavoriteBookmarkStatus | string> {
        if (this.authService.checkUserAuthenticated()) {
            this.favoriteRecipeIds.add(recipe_id);
            return of(this.createToggleStatus(recipe_id));
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.addToFavorites(recipe_id))
        );
    }

    addToBookmarks(recipe_id: string): Observable<ToogleRecipeFavoriteBookmarkStatus | string> {
        if (this.authService.checkUserAuthenticated()) {
            this.bookmarkedRecipeIds.add(recipe_id);
            return of(this.createToggleStatus(recipe_id));
        }
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.addToBookmarks(recipe_id))
        );
    }

    removeFromFavorites(recipe_id: string): Observable<ToogleRecipeFavoriteBookmarkStatus | string> {
        if (this.authService.checkUserAuthenticated()) {
            this.favoriteRecipeIds.delete(recipe_id);
            return of(this.createToggleStatus(recipe_id));
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.removeFromFavorites(recipe_id))
        );
    }

    removeFromBookmarks(recipe_id: string): Observable<ToogleRecipeFavoriteBookmarkStatus | string> {
        if (this.authService.checkUserAuthenticated()) {
            this.bookmarkedRecipeIds.delete(recipe_id);
            return of(this.createToggleStatus(recipe_id));
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.removeFromBookmarks(recipe_id))
        );
    }

    private createToggleStatus(recipeId: string): ToogleRecipeFavoriteBookmarkStatus {
        const status: ToogleRecipeFavoriteBookmarkStatus = {
            recipe_id: recipeId,
            user_id: MOCK_USER_ID,
            bookmarked: this.bookmarkedRecipeIds.has(recipeId),
            favorite: this.favoriteRecipeIds.has(recipeId)
        };
        const recipeDetails = MOCK_RECIPE_DETAILS[recipeId];
        if (recipeDetails) {
            this.setRecipeDetails({
                ...recipeDetails,
                is_bookmarked: status.bookmarked,
                is_favorited: status.favorite
            });
        }
        return status;
    }

    private sortRecipes(
        recipes: RecipeCardInterface[],
        field?: string,
        direction?: string
    ): RecipeCardInterface[] {
        const sortableField = field === 'rating' ? 'ratings' : field;
        if (
            sortableField !== 'recipe_name'
            && sortableField !== 'kit_price'
            && sortableField !== 'ratings'
            && sortableField !== 'number_of_total_visits'
        ) {
            return recipes;
        }

        const multiplier = direction === 'desc' ? -1 : 1;
        return recipes.sort((left, right) => {
            const leftValue = left[sortableField];
            const rightValue = right[sortableField];
            if (typeof leftValue === 'string' && typeof rightValue === 'string') {
                return leftValue.localeCompare(rightValue) * multiplier;
            }
            return (Number(leftValue) - Number(rightValue)) * multiplier;
        });
    }
}
