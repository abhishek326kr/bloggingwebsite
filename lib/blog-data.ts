
export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    description: string;
    content: string; // Could be HTML or Markdown
    category: "Custom Strategies" | "MT5 & Popular Bots" | "Gold & Crypto" | "General Auto-Trading";
    author: string;
    publishDate: string;
    image: string;
    readTime: string;
    isDownloadable?: boolean;
    downloadUrl?: string; // If free download
    price?: "Free" | "Premium";
}

export const BLOG_CATEGORIES = [
    "All",
    "Custom Strategies",
    "MT5 & Popular Bots",
    "Gold & Crypto",
    "General Auto-Trading"
] as const;

export const blogPosts: BlogPost[] = [
    {
        id: "1",
        title: "XAUUSD Gold Scalper Pro: High Accuracy Minute Trading",
        slug: "gold-scalper-pro-xauusd",
        description: "Specialized bot for XAUUSD (Gold) pair. Optimized for M1 and M5 timeframes with news filter integration.",
        content: `
      <h2>Dominating the Gold Market</h2>
      <p>Gold (XAUUSD) is known for its volatility and massive liquidity. Our Gold Scalper Pro is designed to harvest small profits repeatedly throughout the London and New York sessions.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li><strong>Dynamic Spread Adaptation:</strong> Doesn't trade when spreads widen during news.</li>
        <li><strong>Smart Recovery:</strong> Uses a soft-martingale approach that is mathematically calculated to limit drawdown.</li>
        <li><strong>News Filter:</strong> Connects to ForexFactory API to pause trading 30mins before high-impact news.</li>
      </ul>

      <p><img src="https://images.unsplash.com/photo-1610375460993-1a0e94f30d0c?q=80&w=1000&auto=format&fit=crop" alt="Gold Trading Chart" style="width:100%; height:auto; border-radius:12px; margin: 2rem 0;" /></p>
      
      <h3>Backtest Results</h3>
      <p>In 2025 backtests, this bot achieved a 92% win rate with a maximum drawdown of 8%. It requires a low-latency VPS for optimal performance.</p>
    `,
        category: "Gold & Crypto",
        author: "AlgoTeam",
        publishDate: "Feb 20, 2026",
        image: "https://images.unsplash.com/photo-1610375460993-1a0e94f30d0c?q=80&w=1000&auto=format&fit=crop",
        readTime: "4 min read",
        isDownloadable: false,
        price: "Premium"
    },
    {
        id: "2",
        title: "MT5 Trend Catcher: The Most Popular Trend Following Bot",
        slug: "mt5-trend-catcher-popular",
        description: "The classic trend-following strategy ported to MetaTrader 5 with advanced trailing stop features.",
        content: `
      <h2>The Trend is Your Friend</h2>
      <p>This is the bot that everyone asks for. A robust, multi-currency trend catcher that works beautifully on EURUSD, GBPUSD, and USDJPY. It uses a combination of ADX and EMA crosses to identify strong momentum.</p>

      <h3>Platform: MetaTrader 5 (MT5)</h3>
      <p>Built specifically for MT5 to leverage its multi-threaded backtesting capabilities and hedging mode.</p>
    `,
        category: "MT5 & Popular Bots",
        author: "Alex Quant",
        publishDate: "Feb 18, 2026",
        image: "https://images.unsplash.com/photo-1611974765270-ca12586343bb?q=80&w=1000&auto=format&fit=crop",
        readTime: "6 min read",
        isDownloadable: true,
        downloadUrl: "#",
        price: "Free"
    },
    {
        id: "3",
        title: "Custom Strategy: 'The London Breakout' Implementation",
        slug: "custom-london-breakout-strategy",
        description: "A client requested a specific variation of the London Breakout strategy. Here is how we automated it.",
        content: `
      <h2>From Idea to Code</h2>
      <p>One of our users submitted a strategy based on the range formed between 7:00 AM and 8:00 AM GMT. We converted this manual rule into a fully automated EA.</p>

      <h3>Strategy Logic</h3>
      <p>The bot places buy stop and sell stop orders at the highs and lows of the designated hour. When one triggers, the other is cancelled (OCO).</p>

      <blockquote>"I had this strategy in my head for years. AlgoTradingBot turned it into reality in 2 days." - John D.</blockquote>
    `,
        category: "Custom Strategies",
        author: "Dev Support",
        publishDate: "Feb 15, 2026",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
        readTime: "3 min read",
        isDownloadable: false,
        price: "Premium"
    },
    {
        id: "4",
        title: "Crypto Arbitrage Hunter v3.0",
        slug: "crypto-arbitrage-hunter-v3",
        description: "Exploiting price differences between Binance and Kraken. A high-frequency bot for the crypto enthusiast.",
        content: "<p>Arbitrage opportunities are rare but profitable. This bot scans 20 pairs...</p>",
        category: "Gold & Crypto",
        author: "Sarah Neural",
        publishDate: "Feb 10, 2026",
        image: "https://images.unsplash.com/photo-1621504450162-e159871508f0?q=80&w=1000&auto=format&fit=crop",
        readTime: "7 min read",
        isDownloadable: true,
        downloadUrl: "#",
        price: "Free"
    },
    {
        id: "5",
        title: "General RSI & Bollinger Band Scalper",
        slug: "general-rsi-bb-scalper",
        description: "A reliable mean-reversion bot that works on almost any timeframe and asset class.",
        content: "<p>Classic mean reversion. Buy when price hits the lower band and RSI is oversold...</p>",
        category: "General Auto-Trading",
        author: "Code Master",
        publishDate: "Jan 28, 2026",
        image: "https://images.unsplash.com/photo-1642790299650-7f287413c2c1?q=80&w=1000&auto=format&fit=crop",
        readTime: "5 min read",
        isDownloadable: true,
        downloadUrl: "#",
        price: "Free"
    },
    {
        id: "6",
        title: "Submit Your Strategy: How Custom Bots Work",
        slug: "how-custom-bots-work",
        description: "Do you have a winning strategy? Learn how we can turn your rules into a 24/7 trading machine.",
        content: "<p>Don't let your strategy sleep when you do. Our custom bot service allows you...</p>",
        category: "Custom Strategies",
        author: "Admin",
        publishDate: "Jan 20, 2026",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
        readTime: "4 min read",
        isDownloadable: false,
        price: "Premium"
    }
];

export async function getAllPosts() {
    // Simulate DB Delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return blogPosts;
}

export async function getPostBySlug(slug: string) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return blogPosts.find(post => post.slug === slug);
}

export async function getPostsByCategory(category: string) {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (category === "All") return blogPosts;
    return blogPosts.filter(post => post.category === category);
}

export async function getLatestPosts(limit: number = 6) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return blogPosts.slice(0, limit);
}
