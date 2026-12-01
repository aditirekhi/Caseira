import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FetchAllRegionsResponse } from '../../shared/interfaces/regions.interface';
import { MOCK_REGIONS } from '../../mock-data/mock-data';

@Service()
export class RegionsService {
    getAllRegions(): Observable<FetchAllRegionsResponse[] | string> {
        return of(MOCK_REGIONS.map((region) => ({ ...region })));
    }
}
