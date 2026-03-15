import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, NavLink, Route, Routes } from "react-router-dom";
import { OverviewPage } from "./pages/OverviewPage";
import { AuthPage } from "./pages/AuthPage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { BudgetsPage } from "./pages/BudgetsPage";
import { AiAssistantPage } from "./pages/AiAssistantPage";
import { PortfolioPage } from "./pages/PortfolioPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api";

const initialTransactionForm = {
  title: "",
  amount: "",
  type: "expense",
  category: "",
  note: "",
  transactionDate: new Date().toISOString().slice(0, 10)
};

const initialBudgetForm = {
  category: "",
  limitAmount: "",
  period: "monthly"
};

const initialAuthForm = {
  name: "",
  email: "",
  password: ""
};

const initialPortfolioForm = {
  symbol: "",
  companyName: "",
  sector: "",
  exchange: "NSE",
  quantity: "",
  buyPrice: "",
  currentPrice: "",
  purchaseDate: new Date().toISOString().slice(0, 10),
  thesis: ""
};

function AppLayout({ children, session, onLogout }) {
  const navItems = [
    { to: "/", label: "Overview" },
    { to: "/transactions", label: "Transactions" },
    { to: "/budgets", label: "Budgets" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/assistant", label: "AI Assistant" },
    { to: "/auth", label: session ? "Account" : "Login" }
  ];

  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-topbar">
          <div>
            <p className="eyebrow">MERN + AI Finance Platform</p>
            <h1>Track money, surface patterns, and manage your platform page by page.</h1>
            <p className="hero-copy">
              Your finance app now has dedicated routes for overview, transactions, budgets, and AI.
            </p>
          </div>
          {session ? (
            <button type="button" className="secondary-button hero-button" onClick={onLogout}>
              Logout
            </button>
          ) : null}
        </div>

        <nav className="nav-tabs">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </section>

      {children}
    </div>
  );
}

export default function App() {
  const [authMode, setAuthMode] = useState("register");
  const [authForm, setAuthForm] = useState(initialAuthForm);
  const [session, setSession] = useState(() => {
    const stored = localStorage.getItem("finance-platform-session");
    return stored ? JSON.parse(stored) : null;
  });
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0
  });
  const [budgets, setBudgets] = useState([]);
  const [budgetForm, setBudgetForm] = useState(initialBudgetForm);
  const [chartData, setChartData] = useState({
    monthly: [],
    categories: []
  });
  const [transactionForm, setTransactionForm] = useState(initialTransactionForm);
  const [portfolioForm, setPortfolioForm] = useState(initialPortfolioForm);
  const [portfolioHoldings, setPortfolioHoldings] = useState([]);
  const [portfolioOverview, setPortfolioOverview] = useState({
    totalInvested: 0,
    currentValue: 0,
    totalProfitLoss: 0,
    totalProfitLossPercent: 0,
    sectorAllocation: {}
  });
  const [marketIdeas, setMarketIdeas] = useState([]);
  const [prompt, setPrompt] = useState("How is my spending looking this month?");
  const [aiReply, setAiReply] = useState("");
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [portfolioPrompt, setPortfolioPrompt] = useState(
    "Based on my income and expenses, how much should I invest in Indian stocks each month?"
  );
  const [portfolioAiReply, setPortfolioAiReply] = useState("");
  const [loadingPortfolioInsight, setLoadingPortfolioInsight] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  function getAuthHeaders(includeJson = false) {
    const headers = {};

    if (includeJson) {
      headers["Content-Type"] = "application/json";
    }

    if (session?.token) {
      headers.Authorization = `Bearer ${session.token}`;
    }

    return headers;
  }

  async function loadData() {
    if (!session?.token) {
      setTransactions([]);
      setBudgets([]);
      setChartData({ monthly: [], categories: [] });
      setPortfolioHoldings([]);
      setPortfolioOverview({
        totalInvested: 0,
        currentValue: 0,
        totalProfitLoss: 0,
        totalProfitLossPercent: 0,
        sectorAllocation: {}
      });
      setMarketIdeas([]);
      setSummary({ totalIncome: 0, totalExpenses: 0, balance: 0 });
      return;
    }

    const [
      transactionsResponse,
      summaryResponse,
      budgetsResponse,
      chartsResponse,
      portfolioResponse,
      portfolioOverviewResponse,
      marketIdeasResponse
    ] = await Promise.all([
      fetch(`${API_BASE_URL}/transactions`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/dashboard/summary`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/budgets/performance`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/dashboard/charts`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/portfolio`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/portfolio/overview`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE_URL}/portfolio/ideas`, { headers: getAuthHeaders() })
    ]);

    const [transactionsData, summaryData, budgetsData, chartsData, portfolioData, overviewData, ideasData] =
      await Promise.all([
      transactionsResponse.json(),
      summaryResponse.json(),
      budgetsResponse.json(),
      chartsResponse.json(),
      portfolioResponse.json(),
      portfolioOverviewResponse.json(),
      marketIdeasResponse.json()
    ]);

    setTransactions(transactionsData);
    setSummary(summaryData);
    setBudgets(budgetsData);
    setChartData(chartsData);
    setPortfolioHoldings(portfolioData);
    setPortfolioOverview(overviewData);
    setMarketIdeas(ideasData);
  }

  useEffect(() => {
    loadData().catch((error) => {
      console.error("Failed to load dashboard data", error);
    });
  }, [session]);

  async function handleTransactionSubmit(event) {
    event.preventDefault();

    await fetch(`${API_BASE_URL}/transactions`, {
      method: "POST",
      headers: getAuthHeaders(true),
      body: JSON.stringify({
        ...transactionForm,
        amount: Number(transactionForm.amount)
      })
    });

    setTransactionForm(initialTransactionForm);
    await loadData();
  }

  async function handleBudgetSubmit(event) {
    event.preventDefault();

    await fetch(`${API_BASE_URL}/budgets`, {
      method: "POST",
      headers: getAuthHeaders(true),
      body: JSON.stringify({
        ...budgetForm,
        limitAmount: Number(budgetForm.limitAmount)
      })
    });

    setBudgetForm(initialBudgetForm);
    await loadData();
  }

  async function handleGenerateInsight() {
    setLoadingInsight(true);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/insights`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      setAiReply(data.reply);
    } finally {
      setLoadingInsight(false);
    }
  }

  async function handlePortfolioSubmit(event) {
    event.preventDefault();

    await fetch(`${API_BASE_URL}/portfolio`, {
      method: "POST",
      headers: getAuthHeaders(true),
      body: JSON.stringify({
        ...portfolioForm,
        quantity: Number(portfolioForm.quantity),
        buyPrice: Number(portfolioForm.buyPrice),
        currentPrice: Number(portfolioForm.currentPrice)
      })
    });

    setPortfolioForm(initialPortfolioForm);
    await loadData();
  }

  async function handleGeneratePortfolioInsight() {
    setLoadingPortfolioInsight(true);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/portfolio-insights`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify({ prompt: portfolioPrompt })
      });

      const data = await response.json();
      setPortfolioAiReply(data.reply);
    } finally {
      setLoadingPortfolioInsight(false);
    }
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    setAuthMessage("");

    const endpoint = authMode === "register" ? "register" : "login";
    const payload =
      authMode === "register"
        ? authForm
        : { email: authForm.email, password: authForm.password };

    const response = await fetch(`${API_BASE_URL}/auth/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      setAuthMessage(data.message || "Authentication failed.");
      return;
    }

    localStorage.setItem("finance-platform-session", JSON.stringify(data));
    setSession(data);
    setAuthMessage(`Signed in as ${data.user.name}`);
    setAuthForm(initialAuthForm);
  }

  function handleLogout() {
    localStorage.removeItem("finance-platform-session");
    setSession(null);
    setAuthMessage("Logged out.");
  }

  const sharedPageProps = {
    session,
    summary,
    chartData,
    transactions,
    budgets,
    portfolioForm,
    setPortfolioForm,
    portfolioHoldings,
    portfolioOverview,
    marketIdeas,
    transactionForm,
    setTransactionForm,
    budgetForm,
    setBudgetForm,
    prompt,
    setPrompt,
    aiReply,
    loadingInsight,
    portfolioPrompt,
    setPortfolioPrompt,
    portfolioAiReply,
    loadingPortfolioInsight,
    authMode,
    setAuthMode,
    authForm,
    setAuthForm,
    authMessage,
    onTransactionSubmit: handleTransactionSubmit,
    onBudgetSubmit: handleBudgetSubmit,
    onGenerateInsight: handleGenerateInsight,
    onPortfolioSubmit: handlePortfolioSubmit,
    onGeneratePortfolioInsight: handleGeneratePortfolioInsight,
    onAuthSubmit: handleAuthSubmit
  };

  return (
    <BrowserRouter>
      <AppLayout session={session} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<OverviewPage {...sharedPageProps} />} />
          <Route path="/transactions" element={<TransactionsPage {...sharedPageProps} />} />
          <Route path="/budgets" element={<BudgetsPage {...sharedPageProps} />} />
          <Route path="/portfolio" element={<PortfolioPage {...sharedPageProps} />} />
          <Route path="/assistant" element={<AiAssistantPage {...sharedPageProps} />} />
          <Route path="/auth" element={<AuthPage {...sharedPageProps} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
