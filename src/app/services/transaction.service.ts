import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {

  // Base URL pointing to our Spring Boot REST Controller
  private apiUrl = 'http://localhost:8080/api/transactions';

  constructor(private http: HttpClient) {}

  // GET all transactions — newest first (used by Page 3)
  getAllTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl);
  }

  // GET transactions by stock ID
  getTransactionsByStockId(stockId: number): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/stock/${stockId}`);
  }

  // GET transactions by type — BUY or SELL
  getTransactionsByType(type: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/type/${type}`);
  }

  // POST save a new transaction
  saveTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, transaction);
  }
}