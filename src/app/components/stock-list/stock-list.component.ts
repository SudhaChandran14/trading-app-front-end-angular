import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../../models/stock.model';
import { StockService } from '../../services/stock.service';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, CurrencyPipe],
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {

  stocks: Stock[] = [];
  filteredStocks: Stock[] = [];
  searchKeyword: string = '';

  constructor(
    private stockService: StockService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.stockService.getAllStocks().subscribe({
      next: (data: Stock[]) => {
        this.stocks = [...data];
        this.filteredStocks = [...data];
        this.cdr.detectChanges();
        console.log('filteredStocks length:', this.filteredStocks.length);
      },
      error: (err) => { console.error('Error:', err); }
    });
  }

  onSearch(): void {
    const q = this.searchKeyword.toLowerCase();
    this.filteredStocks = this.stocks.filter(s =>
      s.stock_name.toLowerCase().includes(q) ||
      s.stock_ticker.toLowerCase().includes(q)
    );
  }

  getQtyLevel(qty: number): string {
    if (qty > 500)  return 'HIGH';
    if (qty >= 100) return 'MEDIUM';
    return 'LOW';
  }
}