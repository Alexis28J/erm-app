import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { RefundRequest } from '../interfaces/refund-request';
import { Observable } from 'rxjs';


/**
 * Service responsible for handling refund requests within the application.
 * Provides methods to create, retrieve, update, and delete refund requests.
 * This service acts as an intermediary between the application and the backend API 
 * for refund requests.
 */


@Injectable({
  providedIn: 'root',
})

/** Responsabile delle richieste di rimborso */
export class RefundRequestService {


  /** URL API PER LE RICHIESTE DI RIMBORSO */
  /**
   * The URL endpoint for accessing refund requests.
   * It uses the base API URL defined in the environment configuration.
   */
  private readonly apiUrl = `${environment.apiUrl}/refundRequests`;


  /** INIEZIONE DELLE DIPENDENZE TRAMITE IL COSTRUTTORE */
  constructor(private http: HttpClient) { }


  /** METODO PER OTTENERE TUTTE LE RICHIESTE DI RIMBORSO */
  /**
   * Retrieves all refund requests. Doesn't filter by user or any other criteria.
   * 
   * @returns An observable containing an array of all refund requests.
   */
  getRequests(): Observable<RefundRequest[]> {
    return this.http.get<RefundRequest[]>(this.apiUrl);
  }


  /** METODO PER OTTENERE UNA RICHIESTA TRAMITE ID */
  /**
   * Retrieves a refund request by its ID.
   * 
   * @param id The ID of the refund request to retrieve.
   * @returns An observable containing the refund request with the specified ID.
   */
  getRequestById(id: string): Observable<RefundRequest> {
    return this.http.get<RefundRequest>(`${this.apiUrl}/${id}`);
  }


  /** METODO PER OTTENERE 1 O PIÙ RICHIESTE DI UN UTENTE TRAMITE IL SUO ID */
  /**
   * Retrieves one or more refund requests for a specific user by their ID.
   * Note: An employee can have multiple refund requests.
   * 
   * @param userId The ID of the user whose refund requests are to be retrieved.
   * @returns An observable containing an array of refund requests for the specified user.
   */
  getRequestsByUserId(userId: string): Observable<RefundRequest[]> {
    return this.http.get<RefundRequest[]>
      (`${this.apiUrl}?userId=${userId}`);

  }


  /** METODO PER CREARE UNA NUOVA RICHIESTA DI RIMBORSO */
  /**
   * Creates a new refund request. This method sends a POST request 
   * to the API with the request data.
   * 
   * @param request The refund request data to be created.
   * @returns An observable containing the created refund request.
   */
  createRequest(request: RefundRequest): Observable<RefundRequest> {
    return this.http.post<RefundRequest>(
      this.apiUrl,
      request
    );
  }


  /** METODO PER AGGIORNARE UNA RICHIESTA DI RIMBORSO */
  /**
   * Updates an existing refund request by its ID.
   * Sends a PUT request to the API with the updated request data.
   * 
   * @param id The ID of the refund request to update.
   * @param request The updated refund request data.
   * @returns An observable containing the updated refund request.
   */
  updateRequest(
    id: string,
    request: RefundRequest
  ): Observable<RefundRequest> {
    return this.http.put<RefundRequest>(
      `${this.apiUrl}/${id}`,
      request
    );
  }


  /** METODO PER ELIMINARE UNA RICHIESTA DI RIMBORSO */
  /**
   * Deletes a refund request by its ID.
   * Sends a DELETE request to the API to remove the specified refund request.
   * 
   * @param id The ID of the refund request to delete.
   * @returns An observable indicating the completion of the delete operation.
   */
  deleteRequest(
    id: string
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

}



// VS Code counter: 44 code lines (27/11/2026)