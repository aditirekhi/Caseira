import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AllCategoryDetailsInterface } from '../../shared/interfaces/categories.interface';
import { MOCK_CATEGORIES } from '../../mock-data/mock-data';

@Service()
export class CategoriesService {
    fetchAllCategories(): Observable<AllCategoryDetailsInterface[] | string> {
        return of(MOCK_CATEGORIES.map((category) => ({ ...category })));
    }
}
