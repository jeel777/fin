import { formatCurrency } from "../utils/currency";

export function PortfolioPage({
  session,
  portfolioForm,
  setPortfolioForm,
  portfolioHoldings,
  portfolioOverview,
  marketIdeas,
  portfolioPrompt,
  setPortfolioPrompt,
  portfolioAiReply,
  loadingPortfolioInsight,
  onPortfolioSubmit,
  onGeneratePortfolioInsight
}) {
  return (
    <>
      <section className="stats-grid">
        <div className="card stat-card">
          <p className="eyebrow">Portfolio Value</p>
          <h3>{formatCurrency(portfolioOverview.currentValue)}</h3>
        </div>
        <div className="card stat-card">
          <p className="eyebrow">Invested</p>
          <h3>{formatCurrency(portfolioOverview.totalInvested)}</h3>
        </div>
        <div className="card stat-card">
          <p className="eyebrow">Profit / Loss</p>
          <h3 className={portfolioOverview.totalProfitLoss >= 0 ? "income" : "expense"}>
            {formatCurrency(portfolioOverview.totalProfitLoss)}
          </h3>
        </div>
      </section>

      <section className="content-grid">
        <div className="card">
          <p className="eyebrow">Indian Portfolio</p>
          <h2>Add Share Holding</h2>
          <p className="section-copy">
            {session
              ? "Track Indian stocks by symbol, buy date, cost, current price, and thesis."
              : "Log in first to add Indian stock holdings."}
          </p>
          <form className="transaction-form" onSubmit={onPortfolioSubmit}>
            <input
              placeholder="Symbol (example: TCS)"
              value={portfolioForm.symbol}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, symbol: event.target.value })}
              required
            />
            <input
              placeholder="Company name"
              value={portfolioForm.companyName}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, companyName: event.target.value })}
              required
            />
            <input
              placeholder="Sector"
              value={portfolioForm.sector}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, sector: event.target.value })}
              required
            />
            <select
              value={portfolioForm.exchange}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, exchange: event.target.value })}
            >
              <option value="NSE">NSE</option>
              <option value="BSE">BSE</option>
            </select>
            <input
              placeholder="Quantity"
              type="number"
              min="1"
              value={portfolioForm.quantity}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, quantity: event.target.value })}
              required
            />
            <input
              placeholder="Buy price (INR)"
              type="number"
              min="0"
              step="0.01"
              value={portfolioForm.buyPrice}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, buyPrice: event.target.value })}
              required
            />
            <input
              placeholder="Current price (INR)"
              type="number"
              min="0"
              step="0.01"
              value={portfolioForm.currentPrice}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, currentPrice: event.target.value })}
              required
            />
            <input
              type="date"
              value={portfolioForm.purchaseDate}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, purchaseDate: event.target.value })}
              required
            />
            <textarea
              placeholder="Why did you buy this company?"
              rows="3"
              value={portfolioForm.thesis}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, thesis: event.target.value })}
            />
            <button type="submit" disabled={!session}>
              Save holding
            </button>
          </form>
        </div>

        <div className="card">
          <p className="eyebrow">Holdings</p>
          <h2>Your Indian Stocks</h2>
          <div className="portfolio-list">
            {portfolioHoldings.length === 0 ? (
              <p className="empty-state">No holdings yet. Add your first Indian stock position.</p>
            ) : (
              portfolioHoldings.map((holding) => (
                <article className="portfolio-item" key={holding._id}>
                  <div>
                    <h3>
                      {holding.companyName} ({holding.symbol})
                    </h3>
                    <p>
                      {holding.sector} • Bought on {new Date(holding.purchaseDate).toLocaleDateString("en-IN")}
                    </p>
                    <p>
                      Qty {holding.quantity} • Buy {formatCurrency(holding.buyPrice)} • Current{" "}
                      {formatCurrency(holding.currentPrice)}
                    </p>
                  </div>
                  <strong className={holding.profitLoss >= 0 ? "income" : "expense"}>
                    {formatCurrency(holding.profitLoss)}
                  </strong>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div className="card">
          <p className="eyebrow">Research Deck</p>
          <h2>Indian Sector Ideas</h2>
          <div className="market-idea-list">
            {marketIdeas.map((idea) => (
              <article className="market-idea-item" key={idea.symbol}>
                <h3>
                  {idea.companyName} ({idea.symbol})
                </h3>
                <p>{idea.sector}</p>
                <p>{idea.overview}</p>
                <p>
                  <strong>Last year:</strong> {idea.lastYearPerformance}
                </p>
                <p>
                  <strong>3-year view:</strong> {idea.threeYearPerformance}
                </p>
                <p>
                  <strong>Why watch:</strong> {idea.whyWatch}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="card">
          <p className="eyebrow">AI Investing Plan</p>
          <h2>How much should I invest?</h2>
          <p className="section-copy">
            This assistant uses your recorded income, expenses, and Indian stock holdings to suggest a cautious INR
            investing range.
          </p>
          <textarea
            className="prompt-box"
            rows="5"
            value={portfolioPrompt}
            onChange={(event) => setPortfolioPrompt(event.target.value)}
          />
          <button onClick={onGeneratePortfolioInsight} disabled={!session || loadingPortfolioInsight}>
            {loadingPortfolioInsight ? "Thinking..." : "Generate investment plan"}
          </button>
          <div className="ai-output">
            {portfolioAiReply ||
              "Ask how much of your monthly income should go into Indian stocks, which sectors to study, or how concentrated your portfolio looks."}
          </div>
        </div>
      </section>
    </>
  );
}
