from fastapi import FastAPI, HTTPException
from typing import List
from fastapi.middleware.cors import CORSMiddleware

from .services.stock_service import get_all_stocks, get_stock_by_ticker
from .services.ai_service import analyze

app = FastAPI()        # ← Make sure this line exists exactly like this!

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/stocks")
def get_stocks():
    return get_all_stocks()

@app.post("/stocks/analyze")
def analyze_stock(prices: List[float]):
    if not prices:
        raise HTTPException(status_code=400, detail="Prices list cannot be empty")
    return analyze(prices)

@app.get("/stocks/{ticker}")
def get_stock(ticker: str):
    stock = get_stock_by_ticker(ticker.upper())
    if not stock:
        raise HTTPException(status_code=404, detail=f"Ticker '{ticker}' not found")
    return stock