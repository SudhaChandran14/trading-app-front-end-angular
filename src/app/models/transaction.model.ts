export interface Transaction {
  id?:               number;
  stock_id:          number;
  stock_name:        string;
  stock_ticker:      string;
  transaction_type:  string;
  qty:               number;
  price:             number;
  total_value:       number;
  transaction_date?: string;
}