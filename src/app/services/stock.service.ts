import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stock } from '../models/stock.model';

@Injectable({ providedIn: 'root' })
export class StockService {

  private apiUrl = 'http://localhost:8080/api/stocks';

  constructor(private http: HttpClient) {}

  // GET all stocks
  getAllStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>(this.apiUrl);
  }

  // GET one stock by ID
  getStockById(id: number): Observable<Stock> {
    return this.http.get<Stock>(`${this.apiUrl}/${id}`);
  }

  // PUT reduce qty when user buys
  reduceQty(stockId: number, qty: number): Observable<Stock> {
    return this.http.put<Stock>(`${this.apiUrl}/reduce/${stockId}?qty=${qty}`, {});
  }

  // PUT increase qty when user sells
  increaseQty(stockId: number, qty: number): Observable<Stock> {
    return this.http.put<Stock>(`${this.apiUrl}/increase/${stockId}?qty=${qty}`, {});
  }
}