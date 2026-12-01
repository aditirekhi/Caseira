import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from './cookie.service';
import {
    AuthenticationResponse,
    ChangePasswordRequest,
    UserLogInRequest,
    UserSignInRequest
} from '../../shared/interfaces/authentication.interface';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { UpdateCartRequest } from '../../shared/interfaces/cart.interface';
import { CartService } from './cart.service';
import { MOCK_AUTHENTICATION_RESPONSE } from '../../mock-data/mock-data';

@Service()
export class AuthenticationService {
    private router: Router = inject(Router);
    private cookieService: CookieService = inject(CookieService);
    private cartService: CartService = inject(CartService);

    private workflowComplete$ = new BehaviorSubject<boolean>(false);
    private pendingRequestQueue: {
        service: CartService;
        method: 'updateCartDetails';
        payload: UpdateCartRequest;
    }[] = [];

    get isWorkflowComplete$(): Observable<boolean> {
        return this.workflowComplete$.asObservable();
    }

    setWorkflowComplete(value: boolean): void {
        this.workflowComplete$.next(value);
    }

    userSignIn(_userSignInPayload: UserSignInRequest): Observable<string | null> {
        this.completeMockAuthentication();
        return of(null);
    }

    userLogin(_userLoginPayload: UserLogInRequest): Observable<string | null> {
        this.completeMockAuthentication();
        return of(null);
    }

    userLogout(): void {
        this.cookieService.clearCookieState();
        this.setWorkflowComplete(false);
    }

    userForgotPassword(_request: ChangePasswordRequest): Observable<string | null> {
        return of(null);
    }

    checkTokenExpiration(): Observable<boolean> {
        const isExpired = !this.checkUserAuthenticated();
        this.setWorkflowComplete(!isExpired);
        return of(isExpired);
    }

    refreshToken(): Observable<AuthenticationResponse | null> {
        if (this.checkUserAuthenticated()) {
            const authResponse = { ...MOCK_AUTHENTICATION_RESPONSE };
            this.storeToken(authResponse);
            this.setWorkflowComplete(true);
            return of(authResponse);
        }
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
        this.setWorkflowComplete(false);
        return of(null);
    }

    checkUserAuthenticated(): boolean {
        const authDetails = this.cookieService.fetchUserAuthDetailsFromCookie();
        return Boolean(authDetails?.access_token);
    }

    hasPendingRequests(): boolean {
        return this.pendingRequestQueue.length > 0;
    }

    queuePendingRequest(service: CartService, method: 'updateCartDetails', payload: UpdateCartRequest): void {
        this.pendingRequestQueue.push({ service, method, payload });
    }

    processPendingRequests(): void {
        while (this.pendingRequestQueue.length > 0) {
            const { service, method, payload } = this.pendingRequestQueue.shift()!;
            service[method](payload).subscribe();
        }
    }

    private completeMockAuthentication(): void {
        this.storeToken({ ...MOCK_AUTHENTICATION_RESPONSE });
        this.setWorkflowComplete(true);
        this.cartService.fetchCartDetailsByUserId().subscribe();
    }

    private storeToken(tokenData: AuthenticationResponse): void {
        this.cookieService.updateAuthDetailsInCookie(tokenData);
    }
}
