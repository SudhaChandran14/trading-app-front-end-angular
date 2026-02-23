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
   imports: [NgFor, NgIf, FormsModule, CurrencyPipe, DecimalPipe], // Added NgIf
  templateUrl: './trade.component.html',
  styleUrls: ['./trade.component.css']
})
export class TradeComponent implements OnInit {

  marketStocks: Stock[] = [];   // Holds all market stocks
  userStocks: UserStock[] = []; // Holds all user stocks

  // Holds qty input for each market stock — key is stockId
  buyQtyMap: { [stockId: number]: number } = {};

  // Holds qty input for each user stock — key is id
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

  // Load all market stocks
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

  // Load all user stocks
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

  // BUY stock — reduce market qty and add to user portfolio
  buyStock(stock: Stock): void {
    const qty = this.buyQtyMap[stock.stockId] || 0;

    // Validate qty
    if (qty <= 0) {
      alert('⚠ Please enter a valid quantity!');
      return;
    }

    // Check if enough qty available in market
    if (qty > stock.availableQty) {
      alert(`⚠ Only ${stock.availableQty} shares available!`);
      return;
    }

    // Step 1 — Reduce qty from market stock
    this.stockService.reduceQty(stock.stockId, qty).subscribe({
      next: () => {
        // Step 2 — Add stock to user portfolio
        const userStock: UserStock = {
          stockId:     stock.stockId,
          stockName:   stock.stockName,
          stockTicker: stock.stockTicker,
          qty:         qty,
          price:       stock.stockPrice
        };

        this.userStockService.buyUserStock(userStock).subscribe({
          next: () => {
            alert(`✅ Successfully bought ${qty} shares of ${stock.stockName}!`);
            this.buyQtyMap[stock.stockId] = 0; // Reset qty input
            this.loadMarketStocks();            // Refresh market stocks
            this.loadUserStocks();              // Refresh user stocks
          },
          error: (err) => { console.error('Error adding to portfolio:', err); }
        });
      },
      error: (err) => { console.error('Error reducing stock qty:', err); }
    });
  }

  // SELL stock — increase market qty and reduce from user portfolio
  sellStock(userStock: UserStock): void {
    const qty = this.sellQtyMap[userStock.id!] || 0;

    // Validate qty
    if (qty <= 0) {
      alert('⚠ Please enter a valid quantity!');
      return;
    }

    // Check if user has enough shares
    if (qty > userStock.qty) {
      alert(`⚠ You only have ${userStock.qty} shares!`);
      return;
    }

    // Step 1 — Increase qty back to market stock
    this.stockService.increaseQty(userStock.stockId, qty).subscribe({
      next: () => {
        // Step 2 — Reduce qty from user portfolio
        this.userStockService.sellUserStock(userStock.id!, qty).subscribe({
          next: () => {
            alert(`✅ Successfully sold ${qty} shares of ${userStock.stockName}!`);
            this.sellQtyMap[userStock.id!] = 0; // Reset qty input
            this.loadMarketStocks();             // Refresh market stocks
            this.loadUserStocks();               // Refresh user stocks
          },
          error: (err) => { console.error('Error selling stock:', err); }
        });
      },
      error: (err) => { console.error('Error increasing stock qty:', err); }
    });
  }
}