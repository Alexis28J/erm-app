import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { map, Observable, switchMap } from 'rxjs';
import { RequestWithUser, User } from '../interfaces/user';
import { UserRole } from '../interfaces/enum';
import { RefundRequest } from '../interfaces/refund-request';


/**
 * This service is responsible for managing user-related operations within the application.
 * It provides methods to retrieve, update, and manage user data, including fetching
 * user details, employees, and associated refund request information.
 */


@Injectable({
  providedIn: 'root',
})

export class UserService {


  /** URL API PER GLI UTENTI */
  /**
   * The base URL for the users API endpoint used to manage user data.
   * It is constructed using the environment's API URL.
   */
  private readonly apiUrl = `${environment.apiUrl}/users`;


  constructor(private http: HttpClient) { }


  /** METODO PER OTTENERE TUTTI GLI UTENTI */
  /**
   * Retrieves all users, excluding those marked as system configuration users.
   * 
   * @returns An observable containing an array of all non-system configuration users.
   */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map(users => users.filter(user => !user.systemConfig))
    );
  }


  /** METODO PER OTTENERE UN UTENTE SPECIFICO IN BASE ALL'ID */
  /**
   * Retrieves a user by their ID.
   * 
   * @param id The ID of the user to retrieve.
   * @returns An observable containing the user with the specified ID.
   */
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }


  /** METODO PER OTTENERE UN UTENTE SPECIFICO IN BASE ALL'EMAIL */
  /**
   * Retrieves a user by their email address.
   * 
   * @param email The email of the user to retrieve.
   * @returns An observable containing the user with the specified email, or undefined if not found.
   */
  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http
      .get<User[]>(`${this.apiUrl}?email=${email}`)
      .pipe(map(users => users[0]))
  }


  /** METODO PER OTTENERE I DIPENDENTI (EMPLOYEES) */
  /**
   * Retrieves all users with the role of employee, excluding system configuration users.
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


  /** METODO PER AGGIORNARE UN UTENTE */
  /**
   * Updates an existing user by their ID.
   * Sends a PUT request to the API with the updated user data.
   * 
   * @param id The ID of the user to update.
   * @param user The updated user data.
   * @returns An observable containing the updated user.
   */
  updateUser(id: string, user: User): Observable<User> {
    return this.http.put<User>(
      `${this.apiUrl}/${id}`,
      user
    );
  }


  /** METODO PER OTTENERE I DETTAGLI DI UNA RICHIESTA CON I DATI DELL'UTENTE ASSOCIATO */
  /**
   * Retrieves the details of a refund request along with the associated user data.
   * 
   * @param requestId The ID of the refund request to retrieve.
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