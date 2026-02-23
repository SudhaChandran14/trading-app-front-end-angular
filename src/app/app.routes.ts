import { Routes } from '@angular/router';
import { StockListComponent } from './components/stock-list/stock-list.component';
import { TradeComponent } from './components/trade/trade.component';
import { TransactionComponent } from './components/transaction/transaction.component';

export const routes: Routes = [
  { path: '',             redirectTo: 'stocks', pathMatch: 'full' }, // Default → Page 1
  { path: 'stocks',       component: StockListComponent },           // Page 1
  { path: 'trade',        component: TradeComponent },               // Page 2
  { path: 'transactions', component: TransactionComponent },         // Page 3
];