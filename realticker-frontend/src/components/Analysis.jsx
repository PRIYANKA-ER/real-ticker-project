function Analysis({ data }) {
    return (
      <div className="card p-3 mt-3">
        <h4>AI Analysis</h4>
        <p><b>Trend:</b> {data.trend}</p>
        <p><b>Risk:</b> {data.riskLevel}</p>
        <p><b>Action:</b> {data.suggestedAction}</p>
        <p><b>Reason:</b> {data.reason}</p>
      </div>
    );
  }
  
  export default Analysis;