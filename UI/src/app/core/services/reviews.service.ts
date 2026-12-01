import { inject, Service } from '@angular/core';
import { filter, Observable, of, switchMap, take } from 'rxjs';
import { Router } from '@angular/router';
import { Constants } from '../../shared/components/constants/constants';
import {
    RecipeDetailReviewResponse,
    RecipeReviewHelpfulRequest,
    RecipeReviewHelpfulResponse,
    RecipeReviewRequest,
    RecipeReviewResponse
} from '../../shared/interfaces/recipe-review.interface';
import { AuthenticationService } from './authentication.service';
import { MOCK_RECIPE_REVIEW_DETAILS, MOCK_USER_ID } from '../../mock-data/mock-data';

@Service()
export class ReviewsService {
    router: Router = inject(Router);
    authService: AuthenticationService = inject(AuthenticationService);
    constants: Constants = inject(Constants);
    private reviewsByRecipe = new Map<string, RecipeReviewResponse[]>(
        Object.entries(MOCK_RECIPE_REVIEW_DETAILS).map(([recipeId, details]) => [
            recipeId,
            details.review_details.map((review) => ({ ...review }))
        ])
    );

    fetchReviewsByUserId(userId: string): Observable<RecipeReviewResponse[] | string> {
        const reviews = [...this.reviewsByRecipe.values()]
            .flat()
            .filter((review) => review.user_id === userId)
            .map((review) => ({ ...review }));
        return of(reviews);
    }

    fetchReviewDetailsByRecipeId(recipeId: string): Observable<RecipeDetailReviewResponse | string> {
        return of(this.buildReviewDetails(recipeId));
    }

    updateReview(payload: RecipeReviewRequest): Observable<RecipeReviewResponse | string> {
        if (this.authService.checkUserAuthenticated()) {
            if (!payload.recipe_id) {
                return of(this.constants.GENERIC_ERROR_MESSAGE);
            }
            const reviews = this.reviewsByRecipe.get(payload.recipe_id) ?? [];
            const existingReview = reviews.find((review) => review.user_id === MOCK_USER_ID);
            const review: RecipeReviewResponse = {
                recipe_review_id: existingReview?.recipe_review_id ?? `mock-review-${payload.recipe_id}-${MOCK_USER_ID}`,
                ratings: payload.ratings,
                comment: payload.comment,
                user_id: MOCK_USER_ID,
                recipe_id: payload.recipe_id,
                username: 'Aditi',
                created_at: new Date().toISOString(),
                helpful_review_count: existingReview?.helpful_review_count ?? 0,
                helpful_review_given_by_user: existingReview?.helpful_review_given_by_user ?? false
            };
            const updatedReviews = existingReview
                ? reviews.map((item) => item.recipe_review_id === existingReview.recipe_review_id ? review : item)
                : [...reviews, review];
            this.reviewsByRecipe.set(payload.recipe_id, updatedReviews);
            return of({ ...review });
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.updateReview(payload))
        );
    }

    createHelpfulReview(recipeReviewId: string): Observable<RecipeReviewHelpfulResponse | string> {
        const payload: RecipeReviewHelpfulRequest = { recipe_review_id: recipeReviewId };
        if (this.authService.checkUserAuthenticated()) {
            const review = this.findReview(payload.recipe_review_id);
            if (!review) {
                return of(this.constants.GENERIC_ERROR_MESSAGE);
            }
            review.helpful_review_count += 1;
            review.helpful_review_given_by_user = true;
            return of({
                helpful_review_id: `mock-helpful-${recipeReviewId}-${MOCK_USER_ID}`,
                user_id: MOCK_USER_ID,
                recipe_review_id: recipeReviewId
            });
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.createHelpfulReview(recipeReviewId))
        );
    }

    deleteHelpfulReview(recipeReviewId: string): Observable<RecipeReviewHelpfulResponse | string> {
        if (this.authService.checkUserAuthenticated()) {
            const review = this.findReview(recipeReviewId);
            if (!review) {
                return of(this.constants.GENERIC_ERROR_MESSAGE);
            }
            review.helpful_review_count = Math.max(0, review.helpful_review_count - 1);
            review.helpful_review_given_by_user = false;
            return of({
                helpful_review_id: `mock-helpful-${recipeReviewId}-${MOCK_USER_ID}`,
                user_id: MOCK_USER_ID,
                recipe_review_id: recipeReviewId
            });
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        return this.authService.isWorkflowComplete$.pipe(
            filter(Boolean),
            take(1),
            switchMap(() => this.deleteHelpfulReview(recipeReviewId))
        );
    }

    private findReview(recipeReviewId: string): RecipeReviewResponse | undefined {
        for (const reviews of this.reviewsByRecipe.values()) {
            const review = reviews.find((item) => item.recipe_review_id === recipeReviewId);
            if (review) {
                return review;
            }
        }
        return undefined;
    }

    private buildReviewDetails(recipeId: string): RecipeDetailReviewResponse {
        const reviews = this.reviewsByRecipe.get(recipeId) ?? [];
        const ratedReviews = reviews.filter((review) => review.ratings !== null);
        const ratingCount = (rating: number): number =>
            ratedReviews.filter((review) => review.ratings === rating).length;
        const totalRating = ratedReviews.reduce((total, review) => total + (review.ratings ?? 0), 0);

        return {
            total_review_count: reviews.length,
            review_count_5: ratingCount(5),
            review_count_4: ratingCount(4),
            review_count_3: ratingCount(3),
            review_count_2: ratingCount(2),
            review_count_1: ratingCount(1),
            avg_rating: ratedReviews.length ? totalRating / ratedReviews.length : 0,
            review_details: reviews.map((review) => ({ ...review }))
        };
    }
}
