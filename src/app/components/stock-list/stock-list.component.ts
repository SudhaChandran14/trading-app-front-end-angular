import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../../models/stock.model';
import { StockService } from '../../services/stock.service';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [NgFor, FormsModule],
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {

  stocks: Stock[] = [];
  filteredStocks: Stock[] = [];
  searchKeyword: string = '';

  constructor(
    private stockService: StockService,
    private cdr: ChangeDetectorRef  // Forces Angular to detect changes
  ) {}

  ngOnInit(): void {
    this.stockService.getAllStocks().subscribe({
      next: (data: Stock[]) => {
        this.stocks = data;
        this.filteredStocks = data;
        this.cdr.detectChanges();  // Force Angular to update the view
        console.log('filteredStocks length:', this.filteredStocks.length);
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });
  }

  onSearch(): void {
    const q = this.searchKeyword.toLowerCase();
    this.filteredStocks = this.stocks.filter(s =>
      s.stockName.toLowerCase().includes(q) ||
      s.stockTicker.toLowerCase().includes(q)
    );
    this.cdr.detectChanges();  // Force update after search
  }

  trackStock(index: number, stock: Stock): number {
    return stock.stockId;
  }
}