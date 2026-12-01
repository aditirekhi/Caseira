import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SearchResult } from '../../shared/interfaces/search.interface';
import { MOCK_SEARCH_RESULTS } from '../../mock-data/mock-data';

@Service()
export class SearchService {
    searchRecipesIngredients(keyword: string): Observable<SearchResult[] | string> {
        const normalizedKeyword = keyword.trim().toLowerCase();
        const results = normalizedKeyword
            ? MOCK_SEARCH_RESULTS.filter((result) =>
                result.recipe_name.toLowerCase().includes(normalizedKeyword)
                || result.ingredient_list.some((ingredient) =>
                    ingredient.ingredient_name.toLowerCase().includes(normalizedKeyword)
                )
            )
            : [];
        const clonedResults: SearchResult[] = results.map((result): SearchResult => ({
            ...result,
            ingredient_list: [{ ...result.ingredient_list[0] }]
        }));
        return of(clonedResults);
    }
}