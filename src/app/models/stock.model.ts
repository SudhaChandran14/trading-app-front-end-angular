// Interface that matches exactly the Stock Java entity fields
export interface Stock {
  stockId:      number;   // Maps to stock_id in DB
  stockName:    string;   // Maps to stock_name in DB
  stockTicker:  string;   // Maps to stock_ticker in DB
  stockPrice:   number;   // Maps to stock_price in DB
  availableQty: number;   // Maps to available_qty in DB
}