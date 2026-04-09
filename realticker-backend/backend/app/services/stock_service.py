import json

def get_all_stocks():
    with open("app/data/mock_data.json") as f:
        return json.load(f)

def get_stock_by_ticker(ticker):
    stocks = get_all_stocks()
    for stock in stocks:
        if stock["ticker"].lower() == ticker.lower():
            return stock
    return None