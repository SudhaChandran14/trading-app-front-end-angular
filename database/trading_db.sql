-- ── TRADECORE DATABASE SCRIPT ──
-- Run this script to set up the trading_db database

-- Step 1: Create database
CREATE DATABASE IF NOT EXISTS trading_db;
USE trading_db;

-- Step 2: Create stock table
CREATE TABLE stock (
    stock_id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    stock_name     VARCHAR(100) NOT NULL,
    stock_ticker   VARCHAR(10)  NOT NULL,
    stock_price    DECIMAL(10,2) NOT NULL,
    available_qty  INT NOT NULL
);

-- Step 3: Create user_stock table
CREATE TABLE user_stock (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    stock_id     BIGINT NOT NULL,
    stock_name   VARCHAR(100) NOT NULL,
    stock_ticker VARCHAR(10)  NOT NULL,
    qty          INT NOT NULL,
    price        DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (stock_id) REFERENCES stock(stock_id)
);

-- Step 4: Create transaction table
CREATE TABLE transaction (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    stock_id         BIGINT NOT NULL,
    stock_name       VARCHAR(100) NOT NULL,
    stock_ticker     VARCHAR(10)  NOT NULL,
    transaction_type VARCHAR(4)   NOT NULL,
    qty              INT NOT NULL,
    price            DECIMAL(10,2) NOT NULL,
    total_value      DECIMAL(10,2) NOT NULL,
    transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Step 5: Insert dummy stock data
INSERT INTO stock (stock_name, stock_ticker, stock_price, available_qty) VALUES
('Apple Inc.',          'AAPL',  178.20, 1200),
('Amazon.com Inc.',     'AMZN',  187.60,  850),
('Tesla Inc.',          'TSLA',  248.75,   60),
('Netflix Inc.',        'NFLX',  452.30,  430),
('Microsoft Corp.',     'MSFT',  415.80,  950),
('Alphabet Inc.',       'GOOGL', 162.45,  310),
('JPMorgan Chase',      'JPM',   198.90,  700),
('Meta Platforms Inc.', 'META',  503.70,   88);