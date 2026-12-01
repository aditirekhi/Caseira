import { inject, Service } from '@angular/core';
import { AuthenticationService } from './authentication.service';
import { Router } from '@angular/router';
import { UserCalendarPlanDetailsRead, UserCalendarPlanDetailsCreateUpdate } from '../../shared/interfaces/user-calendar-plan-details';
import { filter, Observable, of, switchMap, take } from 'rxjs';
import { MOCK_RECIPE_DETAILS, MOCK_RECIPE_CARDS, MOCK_USER_ID } from '../../mock-data/mock-data';

@Service()
export class CalendarPlanDetailsService {
    private router: Router = inject(Router);
    private authService: AuthenticationService = inject(AuthenticationService);
    private plannedDates = new Map<string, UserCalendarPlanDetailsRead>();

    updatePlannedDate(payload: UserCalendarPlanDetailsCreateUpdate): Observable<UserCalendarPlanDetailsRead | string> {
        if (this.authService.checkUserAuthenticated()) {
            return of(this.createMockPlannedDate(payload));
        } else {
            this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
            return this.authService.isWorkflowComplete$.pipe(
                filter(Boolean),
                take(1),
                switchMap(() => this.updatePlannedDate(payload))
            );
        }
    }

    createPlannedDate(payload: UserCalendarPlanDetailsCreateUpdate): Observable<UserCalendarPlanDetailsRead | string> {
        if (this.authService.checkUserAuthenticated()) {
            return of(this.createMockPlannedDate(payload));
        } else {
            this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
            return this.authService.isWorkflowComplete$.pipe(
                filter(Boolean),
                take(1),
                switchMap(() => this.createPlannedDate(payload))
            );
        }
    }

    private createMockPlannedDate(payload: UserCalendarPlanDetailsCreateUpdate): UserCalendarPlanDetailsRead {
        const plannedDate: UserCalendarPlanDetailsRead = {
            user_calendar_plan_details_id: this.plannedDates.get(payload.recipe_id)?.user_calendar_plan_details_id
                ?? `mock-plan-${payload.recipe_id}`,
            recipe_id: payload.recipe_id,
            plan_date: payload.plan_date.toISOString(),
            user_id: MOCK_USER_ID,
            recipe_name: MOCK_RECIPE_DETAILS[payload.recipe_id]?.recipe_name
                ?? MOCK_RECIPE_CARDS.find((recipe) => recipe.recipe_id === payload.recipe_id)?.recipe_name
                ?? 'Recipe'
        };
        this.plannedDates.set(payload.recipe_id, plannedDate);
        return { ...plannedDate };
    }
}
