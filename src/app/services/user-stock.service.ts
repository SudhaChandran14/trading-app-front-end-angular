import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserStock } from '../models/user-stock.model';

@Injectable({ providedIn: 'root' })
export class UserStockService {

  private apiUrl = 'http://localhost:8080/api/userstocks';

  constructor(private http: HttpClient) {}

  // GET all user stocks
  getAllUserStocks(): Observable<UserStock[]> {
    return this.http.get<UserStock[]>(this.apiUrl);
  }

  // POST buy stock — adds to user portfolio
  buyUserStock(userStock: UserStock): Observable<UserStock> {
    return this.http.post<UserStock>(`${this.apiUrl}/buy`, userStock);
  }

  // PUT sell stock — reduces qty from user portfolio
  sellUserStock(id: number, qty: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/sell/${id}?qty=${qty}`, {});
  }

  // DELETE user stock by ID
  deleteUserStock(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}