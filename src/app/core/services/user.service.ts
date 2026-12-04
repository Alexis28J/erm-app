/** Angular modules */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

/** RXJS */
import { map, Observable, switchMap } from 'rxjs';

/** Environment configuration */
import { environment } from '../../../environments/environment.development';

/** Interfaces */
import { RequestWithUser, User } from '../interfaces/user';
import { UserRole } from '../interfaces/enum';
import { RefundRequest } from '../interfaces/refund-request';

////////////////////////////////////////////////////////////////////////////////////////

/**
 * This service is responsible for managing user-related operations within the application.
 * 
 * It provides methods to retrieve, update, and manage user data, including fetching
 * 
 * user details, employees, and associated refund request information.
 */

@Injectable({
  providedIn: 'root',
})

export class UserService {

  /**
   * The base URL for the users API endpoint used to manage user data.
   * 
   * It is constructed using the environment's API URL.
   */
  private readonly apiUrl = `${environment.apiUrl}/users`;


  /** 
   * Injection of HttpClient via the constructor for making HTTP requests to the API.
  */
  constructor(private http: HttpClient) { }


  /**
   * This method retrieves all users, excluding those marked as system configuration users.
   * 
   * @returns An observable containing an array of all non-system configuration users.
   */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map(users => users.filter(user => !user.systemConfig))
    );
  }


  /**
   * This method retrieves a user by their ID.
   * 
   * @param id The ID of the user to retrieve.
   * 
   * @returns An observable containing the user with the specified ID.
   */
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }


  /**
   * This method retrieves a user by their email address.
   * 
   * @param email The email of the user to retrieve.
   * 
   * @returns An observable containing the user with the specified email, or undefined if not found.
   */
  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http
      .get<User[]>(`${this.apiUrl}?email=${email}`)
      .pipe(map(users => users[0]))
  }


  /**
   * This method retrieves all users with the role of employee, excluding system configuration users.
   * 
   * @returns An observable containing an array of employee users.
   */
  getEmployees(): Observable<User[]> {
    return this.getUsers().pipe(
      map(users =>
        users.filter(user => user.role === UserRole.EMPLOYEE && !user.systemConfig)
      )
    );
  }


  /**
   * This method updates an existing user by their ID.
   * 
   * It sends a PUT request to the API with the updated user data.
   * 
   * @param id The ID of the user to update.
   * 
   * @param user The updated user data.
   * 
   * @returns An observable containing the updated user.
   */
  updateUser(id: string, user: User): Observable<User> {
    return this.http.put<User>(
      `${this.apiUrl}/${id}`,
      user
    );
  }


  /**
   * This method retrieves the details of a refund request along with the associated user data.
   * 
   * @param requestId The ID of the refund request to retrieve.
   * 
   * @returns An observable containing the refund request with the associated user data.
   */
  getRequestDetails(requestId: string): Observable<RequestWithUser> {

    return this.http.get<RefundRequest>(`${environment.apiUrl}/refundRequests/${requestId}`).pipe(
      switchMap(request =>
        this.http.get<User>(`${environment.apiUrl}/users/${request.userId}`).pipe(
          map(user => ({ ...request, user }))
        )
      )
    );

  }

}



// VS Code counter: 49 code lines (22/10/2026)