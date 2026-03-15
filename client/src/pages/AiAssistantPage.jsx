export function AiAssistantPage({
  session,
  prompt,
  setPrompt,
  aiReply,
  loadingInsight,
  onGenerateInsight
}) {
  return (
    <section className="single-column">
      <div className="card">
        <p className="eyebrow">AI Assistant</p>
        <h2>Ask about your finances</h2>
        <p className="section-copy">
          {session
            ? "Generate INR-based summaries and suggestions from your latest transactions and budgets."
            : "Log in first so the assistant has your data to work with."}
        </p>
        <textarea
          className="prompt-box"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows="5"
        />
        <button onClick={onGenerateInsight} disabled={!session || loadingInsight}>
          {loadingInsight ? "Thinking..." : "Generate insight"}
        </button>
        <div className="ai-output">
          {aiReply || "Ask a finance question to generate a summary from the latest transactions."}
        </div>
      </div>
    </section>
  );
}
