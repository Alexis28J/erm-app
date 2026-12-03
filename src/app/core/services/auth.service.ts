import { Injectable } from '@angular/core';
import { UserService } from './user.service';
import { map, tap } from 'rxjs/operators';
import { User } from '../interfaces/user';
import { UserRole } from '../interfaces/enum';
import { Observable } from 'rxjs';


/**
 * Service for handling authentication and authorization within the application.
 * It provides methods for logging in, logging out, and checking the current user's role 
 * and authentication status.
 */


@Injectable({
    providedIn: 'root'
})

export class AuthService {

    /**
     * Key used to store the current user's information in localStorage.
     * This key is used to persist the current user's information in the browser's localStorage.
     * Is useful for checking the current user's authentication status and role within the application.
     */
    private readonly STORAGE_KEY = 'currentUser';


    constructor(private userService: UserService) { }

    /** METODO PER LOGGARSI */
    /**
     * This method attempts to authenticate the user. 
     * It allows the user to log in (initialize a session) using their respective email and password.
     * @param email The email of the user attempting to log in.
     * @param password The password of the user attempting to log in.
     * @returns An observable that emits the authenticated user if the login is successful, or undefined if the login fails.
     */
    login(email: string, password: string): Observable<User | undefined> {

        return this.userService.getUsers()
            .pipe(
                map(users =>
                    users.find(
                        user => {
                            return user.email.toLowerCase() === email.toLowerCase() &&
                                user.password === password
                        }
                    )
                ),
                tap(user => {
                    if (user) {
                        localStorage.setItem(
                            this.STORAGE_KEY,
                            JSON.stringify(user)
                        );
                    }
                })
            );

    }


    /** METODO PER LOGOUT */
    /** 
     * This method logs out the current user by removing their information from localStorage.
     * It effectively ends the user's session within the application.
    */
    logout() {
        localStorage.removeItem(
            this.STORAGE_KEY
        );
    }


    /** METODO PER OTTENERE L'UTENTE CORRENTE DAL LOCALSTORAGE */
    /**
     * This method retrieves the current user's information from localStorage.
     * 
     * @returns The current user as a User object if available, or null if no user is logged in.
     */
    getCurrentUser(): User | null {

        const user =
            localStorage.getItem(
                this.STORAGE_KEY
            );

        return user
            ? JSON.parse(user)
            : null;

    }


    /** METODO PER VERIFICARE SE L'UTENTE È LOGGATO */
    /**
     * This method checks if there is a currently logged-in user.
     * 
     * @returns True if a user is logged in, false otherwise.
     */
    isLoggedIn(): boolean {
        return !!this.getCurrentUser();
    }


    /** METODO PER CONTROLLARE SE L'UTENTE CORRENTE È HR */
    /**
     * This method checks if the currently logged-in user has the HR role.
     * 
     * @returns True if the current user is an HR, false otherwise.
     */
    isHr(): boolean {

        const user = this.getCurrentUser();

        return user?.role === UserRole.HR;

    }


    /** METODO PER CONTROLLARE SE L'UTENTE CORRENTE È DIPENDENTE NORMALE (EMPLOYEE) */
    /**
     * This method checks if the currently logged-in user has the Employee role.
     * 
     * @returns True if the current user is an Employee, false otherwise.
     */
    isEmployee(): boolean {

        const user = this.getCurrentUser();

        return user?.role === UserRole.EMPLOYEE;

    }

}



// VS Code counter:  59 code lines (14/10/2026)