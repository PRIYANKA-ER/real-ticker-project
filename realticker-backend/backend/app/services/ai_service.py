import math

def analyze(prices):
    first = prices[0]
    last = prices[-1]

    # Trend
    if last > first:
        trend = "Upward"
    elif last < first:
        trend = "Downward"
    else:
        trend = "Sideways"

    # Risk
    mean = sum(prices) / len(prices)
    variance = sum((p - mean) ** 2 for p in prices) / len(prices)
    volatility = math.sqrt(variance)

    if volatility > 10:
        risk = "High"
    elif volatility > 5:
        risk = "Medium"
    else:
        risk = "Low"

    # Action
    if trend == "Upward" and risk != "High":
        action = "Long-term investment"
        reason = "Consistent growth with manageable volatility."
    elif trend == "Sideways":
        action = "Short-term watch"
        reason = "No clear trend observed."
    else:
        action = "Avoid"
        reason = "Downward trend with high risk."

    return {
        "trend": trend,
        "riskLevel": risk,
        "suggestedAction": action,
        "reason": reason
    }