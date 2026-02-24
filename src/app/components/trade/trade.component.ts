import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../../models/stock.model';
import { UserStock } from '../../models/user-stock.model';
import { StockService } from '../../services/stock.service';
import { UserStockService } from '../../services/user-stock.service';

@Component({
  selector: 'app-trade',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, CurrencyPipe, DecimalPipe],
  templateUrl: './trade.component.html',
  styleUrls: ['./trade.component.css']
})
export class TradeComponent implements OnInit {

  marketStocks: Stock[] = [];
  userStocks: UserStock[] = [];

  buyQtyMap: { [stock_id: number]: number } = {};
  sellQtyMap: { [id: number]: number } = {};

  constructor(
    private stockService: StockService,
    private userStockService: UserStockService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMarketStocks();
    this.loadUserStocks();
  }

  loadMarketStocks(): void {
    this.stockService.getAllStocks().subscribe({
      next: (data) => {
        this.marketStocks = data;
        this.cdr.detectChanges();
        console.log('Market stocks:', this.marketStocks.length);
      },
      error: (err) => { console.error('Error loading market stocks:', err); }
    });
  }

  loadUserStocks(): void {
    this.userStockService.getAllUserStocks().subscribe({
      next: (data) => {
        this.userStocks = data;
        this.cdr.detectChanges();
        console.log('User stocks:', this.userStocks.length);
      },
      error: (err) => { console.error('Error loading user stocks:', err); }
    });
  }

  buyStock(stock: Stock): void {
    const qty = this.buyQtyMap[stock.stock_id] || 0;

    if (qty <= 0) {
      alert('⚠ Please enter a valid quantity!');
      return;
    }

    if (qty > stock.available_qty) {
      alert(`⚠ Only ${stock.available_qty} shares available!`);
      return;
    }

    this.stockService.reduceQty(stock.stock_id, qty).subscribe({
      next: () => {
        const userStock: UserStock = {
          stock_id:     stock.stock_id,
          stock_name:   stock.stock_name,
          stock_ticker: stock.stock_ticker,
          qty:          qty,
          price:        stock.stock_price
        };

        this.userStockService.buyUserStock(userStock).subscribe({
          next: () => {
            alert(`✅ Successfully bought ${qty} shares of ${stock.stock_name}!`);
            this.buyQtyMap[stock.stock_id] = 0;
            this.loadMarketStocks();
            this.loadUserStocks();
          },
          error: (err) => { console.error('Error adding to portfolio:', err); }
        });
      },
      error: (err) => { console.error('Error reducing stock qty:', err); }
    });
  }

  sellStock(userStock: UserStock): void {
    const qty = this.sellQtyMap[userStock.id!] || 0;

    if (qty <= 0) {
      alert('⚠ Please enter a valid quantity!');
      return;
    }

    if (qty > userStock.qty) {
      alert(`⚠ You only have ${userStock.qty} shares!`);
      return;
    }

    this.stockService.increaseQty(userStock.stock_id, qty).subscribe({
      next: () => {
        this.userStockService.sellUserStock(userStock.id!, qty).subscribe({
          next: () => {
            alert(`✅ Successfully sold ${qty} shares of ${userStock.stock_name}!`);
            this.sellQtyMap[userStock.id!] = 0;
            this.loadMarketStocks();
            this.loadUserStocks();
          },
          error: (err) => { console.error('Error selling stock:', err); }
        });
      },
      error: (err) => { console.error('Error increasing stock qty:', err); }
    });
  }
}