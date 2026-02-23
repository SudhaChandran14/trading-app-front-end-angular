import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, CurrencyPipe, DatePipe } from '@angular/common';
import { Transaction } from '../../models/transaction.model';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [NgFor, CurrencyPipe, DatePipe], // DatePipe for formatting transaction date
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

  transactions: Transaction[] = []; // Holds all transactions

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}

  // Runs automatically when the component loads
  ngOnInit(): void {
    this.loadTransactions();
  }

  // Loads all transactions from GET /api/transactions
  loadTransactions(): void {
    this.transactionService.getAllTransactions().subscribe({
      next: (data) => {
        this.transactions = data;
        this.cdr.detectChanges(); // Force Angular to update the view
        console.log('Transactions loaded:', this.transactions.length);
      },
      error: (err) => { console.error('Error loading transactions:', err); }
    });
  }
}