function StockTable({ stocks, onSelect }) {
    return (
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Ticker</th>
            <th>Price</th>
            <th>Change %</th>
            <th>Volume</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => (
            <tr key={stock.ticker} onClick={() => onSelect(stock)}>
              <td>{stock.ticker}</td>
              <td>{stock.price}</td>
              <td>{stock.change}</td>
              <td>{stock.volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  
  export default StockTable;