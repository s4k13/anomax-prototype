import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [activeTab, setActiveTab] = useState('trade');
  const [buyerForm, setBuyerForm] = useState({
    buyAsset: '',
    buyAmount: '',
    buyChain: 'Ethereum',
    payAsset: '',
    payChain: 'Ethereum'
  });
  const [sellerForm, setSellerForm] = useState({
    sellAsset: '',
    sellAmount: '',
    sellChain: 'Ethereum',
    receiveAsset: '',
    receiveChain: 'Ethereum'
  });

  // Sample token data with prices and charts
  const tokenData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 51250.75, change: 2.5, chartData: [51000, 51200, 51100, 51250] },
    { symbol: 'ETH', name: 'Ethereum', price: 2850.20, change: 1.8, chartData: [2820, 2840, 2830, 2850] },
    { symbol: 'XAN', name: 'Anomax Token', price: 0.65, change: 5.2, chartData: [0.62, 0.63, 0.64, 0.65] },
    { symbol: 'USDT', name: 'Tether', price: 1.00, change: 0.0, chartData: [1, 1, 1, 1] },
    { symbol: 'USDC', name: 'USD Coin', price: 1.00, change: 0.0, chartData: [1, 1, 1, 1] },
    { symbol: 'BNB', name: 'Binance Coin', price: 350.75, change: -0.5, chartData: [352, 351, 350, 350.75] },
  ];

  // Sample portfolio data
  const portfolioData = [
    { symbol: 'BTC', amount: 0.5, value: 25625.38 },
    { symbol: 'ETH', amount: 5, value: 14251.00 },
    { symbol: 'XAN', amount: 10000, value: 6500.00 },
    { symbol: 'USDC', amount: 5000, value: 5000.00 },
  ];

  // Sample liquidity pools
  const poolData = [
    { pair: 'ETH/USDC', tvl: 1250000, apr: 12.5 },
    { pair: 'XAN/ETH', tvl: 850000, apr: 18.2 },
    { pair: 'BTC/USDT', tvl: 2850000, apr: 8.7 },
  ];

  const handleWalletConnect = () => {
    setWalletConnected(true);
    setTimeout(() => {
      alert('Wallet connected successfully!');
    }, 300);
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleBuyerSubmit = (e) => {
    e.preventDefault();
    if (buyerForm.buyAsset && buyerForm.buyAmount) {
      alert(`Buyer intent submitted for ${buyerForm.buyAmount} ${buyerForm.buyAsset}`);
      setBuyerForm({
        buyAsset: '',
        buyAmount: '',
        buyChain: 'Ethereum',
        payAsset: '',
        payChain: 'Ethereum'
      });
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleSellerSubmit = (e) => {
    e.preventDefault();
    if (sellerForm.sellAsset && sellerForm.sellAmount) {
      alert(`Seller intent submitted for ${sellerForm.sellAmount} ${sellerForm.sellAsset}`);
      setSellerForm({
        sellAsset: '',
        sellAmount: '',
        sellChain: 'Ethereum',
        receiveAsset: '',
        receiveChain: 'Ethereum'
      });
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleInputChange = (e, formType) => {
    const { name, value } = e.target;
    if (formType === 'buyer') {
      setBuyerForm({ ...buyerForm, [name]: value });
    } else {
      setSellerForm({ ...sellerForm, [name]: value });
    }
  };

  // Function to render a mini chart for tokens
  const renderMiniChart = (data) => {
    const maxVal = Math.max(...data);
    const minVal = Math.min(...data);
    
    return (
      <div className="mini-chart">
        {data.map((value, index) => {
          const height = ((value - minVal) / (maxVal - minVal)) * 20 + 5;
          return (
            <div 
              key={index} 
              className="chart-bar" 
              style={{ height: `${height}px` }}
            ></div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="anomax-app">
      <Head>
        <title>Anomax - Multichain Trading Platform</title>
        <meta name="description" content="Anomax Multichain Trading Platform" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <header>
        <div className="logo">
          <i className="fas fa-exchange-alt"></i>
          <span>ANOMAX</span>
        </div>
        <div className="nav-buttons">
          <Link href="/public-intents">
            <button className="nav-button">
              <i className="fas fa-globe"></i> Public Intents
            </button>
          </Link>
          <button 
            className={`wallet-connect ${walletConnected ? 'connected' : ''}`} 
            onClick={handleWalletConnect}
          >
            <i className={`fas ${walletConnected ? 'fa-check-circle' : 'fa-wallet'}`}></i>
            {walletConnected ? 'Connected' : 'Connect Wallet'}
          </button>
        </div>
      </header>

      <div className="market-overview">
        <div className="market-tickers">
          {tokenData.map(token => (
            <div key={token.symbol} className="ticker">
              <div className="ticker-symbol">{token.symbol}</div>
              <div className="ticker-price">${token.price.toLocaleString()}</div>
              <div className={`ticker-change ${token.change >= 0 ? 'positive' : 'negative'}`}>
                {token.change >= 0 ? '+' : ''}{token.change}%
              </div>
              {renderMiniChart(token.chartData)}
            </div>
          ))}
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">$42.8M</div>
          <div className="stat-label">24h Volume</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">1,248</div>
          <div className="stat-label">Live Trades</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">12</div>
          <div className="stat-label">Supported Chains</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">0.15%</div>
          <div className="stat-label">Avg. Fee</div>
        </div>
      </div>

      <div className="main-tabs">
        <div 
          className={`main-tab ${activeTab === 'trade' ? 'active' : ''}`}
          onClick={() => handleTabClick('trade')}
        >
          <i className="fas fa-chart-line"></i> Trade
        </div>
        <div 
          className={`main-tab ${activeTab === 'portfolio' ? 'active' : ''}`}
          onClick={() => handleTabClick('portfolio')}
        >
          <i className="fas fa-chart-pie"></i> Portfolio
        </div>
        <div 
          className={`main-tab ${activeTab === 'pools' ? 'active' : ''}`}
          onClick={() => handleTabClick('pools')}
        >
          <i className="fas fa-water"></i> Liquidity Pools
        </div>
        <div 
          className={`main-tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => handleTabClick('analytics')}
        >
          <i className="fas fa-chart-bar"></i> Analytics
        </div>
      </div>

      {activeTab === 'trade' && (
        <>
          <div className="chain-logos">
            <div className="chain-logo">
              <i className="fab fa-ethereum"></i>
              <span>Ethereum</span>
            </div>
            <div className="chain-logo">
              <i className="fas fa-layer-group"></i>
              <span>Base</span>
            </div>
            <div className="chain-logo">
              <i className="fas fa-bolt"></i>
              <span>Polygon</span>
            </div>
            <div className="chain-logo">
              <i className="fab fa-btc"></i>
              <span>BNB Chain</span>
            </div>
            <div className="chain-logo">
              <i className="fas fa-link"></i>
              <span>Arbitrum</span>
            </div>
          </div>

          <div className="trading-section">
            <div className="chart-container">
              <div className="chart-header">
                <h3>BTC/USDT</h3>
                <div className="chart-actions">
                  <button>1H</button>
                  <button>1D</button>
                  <button>1W</button>
                  <button>1M</button>
                </div>
              </div>
              <div className="price-chart">
                {/* This would be a real chart in production */}
                <div className="chart-placeholder">
                  <i className="fas fa-chart-line"></i>
                  <p>Live Price Chart</p>
                </div>
              </div>
            </div>

            <div className="trading-interface">
              <div className="card">
                <h2 className="section-title">
                  <i className="fas fa-shopping-cart"></i>
                  Buyer Intent
                </h2>
                
                <form onSubmit={handleBuyerSubmit}>
                  <div className="form-group">
                    <label>Asset to Buy</label>
                    <div className="input-with-icon">
                      <i className="fab fa-bitcoin"></i>
                      <input 
                        type="text" 
                        placeholder="e.g. BTC" 
                        name="buyAsset"
                        value={buyerForm.buyAsset}
                        onChange={(e) => handleInputChange(e, 'buyer')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Amount</label>
                    <div className="input-with-icon">
                      <i className="fas fa-coins"></i>
                      <input 
                        type="number" 
                        placeholder="0.00" 
                        name="buyAmount"
                        value={buyerForm.buyAmount}
                        onChange={(e) => handleInputChange(e, 'buyer')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Receive Chain</label>
                    <div className="input-with-icon">
                      <i className="fas fa-link"></i>
                      <select 
                        name="buyChain"
                        value={buyerForm.buyChain}
                        onChange={(e) => handleInputChange(e, 'buyer')}
                      >
                        <option>Ethereum</option>
                        <option>Base</option>
                        <option>Polygon</option>
                        <option>BNB Chain</option>
                        <option>Arbitrum</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Pay Asset</label>
                    <div className="input-with-icon">
                      <i className="fas fa-dollar-sign"></i>
                      <input 
                        type="text" 
                        placeholder="e.g. USDT" 
                        name="payAsset"
                        value={buyerForm.payAsset}
                        onChange={(e) => handleInputChange(e, 'buyer')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Pay Chain</label>
                    <div className="input-with-icon">
                      <i className="fas fa-link"></i>
                      <select 
                        name="payChain"
                        value={buyerForm.payChain}
                        onChange={(e) => handleInputChange(e, 'buyer')}
                      >
                        <option>Ethereum</option>
                        <option>Base</option>
                        <option>Polygon</option>
                        <option>BNB Chain</option>
                        <option>Arbitrum</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="submit-btn">Submit Buyer Intent</button>
                </form>
              </div>

              <div className="card">
                <h2 className="section-title">
                  <i className="fas fa-store"></i>
                  Seller Intent
                </h2>
                
                <form onSubmit={handleSellerSubmit}>
                  <div className="form-group">
                    <label>Asset to Sell</label>
                    <div className="input-with-icon">
                      <i className="fab fa-ethereum"></i>
                      <input 
                        type="text" 
                        placeholder="e.g. ETH" 
                        name="sellAsset"
                        value={sellerForm.sellAsset}
                        onChange={(e) => handleInputChange(e, 'seller')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Amount</label>
                    <div className="input-with-icon">
                      <i className="fas fa-coins"></i>
                      <input 
                        type="number" 
                        placeholder="0.00" 
                        name="sellAmount"
                        value={sellerForm.sellAmount}
                        onChange={(e) => handleInputChange(e, 'seller')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Sell Chain</label>
                    <div className="input-with-icon">
                      <i className="fas fa-link"></i>
                      <select 
                        name="sellChain"
                        value={sellerForm.sellChain}
                        onChange={(e) => handleInputChange(e, 'seller')}
                      >
                        <option>Ethereum</option>
                        <option>Base</option>
                        <option>Polygon</option>
                        <option>BNB Chain</option>
                        <option>Arbitrum</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Receive Asset</label>
                    <div className="input-with-icon">
                      <i className="fas fa-dollar-sign"></i>
                      <input 
                        type="text" 
                        placeholder="e.g. USDC" 
                        name="receiveAsset"
                        value={sellerForm.receiveAsset}
                        onChange={(e) => handleInputChange(e, 'seller')}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Receive Chain</label>
                    <div className="input-with-icon">
                      <i className="fas fa-link"></i>
                      <select 
                        name="receiveChain"
                        value={sellerForm.receiveChain}
                        onChange={(e) => handleInputChange(e, 'seller')}
                      >
                        <option>Ethereum</option>
                        <option>Base</option>
                        <option>Polygon</option>
                        <option>BNB Chain</option>
                        <option>Arbitrum</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="submit-btn">Submit Seller Intent</button>
                </form>
              </div>
            </div>
          </div>

          <div className="order-book">
            <h2 className="section-title">
              <i className="fas fa-book"></i>
              Order Book
            </h2>
            <div className="order-book-content">
              <div className="bids">
                <h3>Bids (Buy Orders)</h3>
                <div className="order-list">
                  <div className="order">
                    <span className="price">$51,240.00</span>
                    <span className="amount">0.45 BTC</span>
                    <span className="total">$23,058.00</span>
                  </div>
                  <div className="order">
                    <span className="price">$51,235.00</span>
                    <span className="amount">1.20 BTC</span>
                    <span className="total">$61,482.00</span>
                  </div>
                  <div className="order">
                    <span className="price">$51,230.00</span>
                    <span className="amount">0.75 BTC</span>
                    <span className="total">$38,422.50</span>
                  </div>
                </div>
              </div>
              <div className="asks">
                <h3>Asks (Sell Orders)</h3>
                <div className="order-list">
                  <div className="order">
                    <span className="price">$51,250.00</span>
                    <span className="amount">0.80 BTC</span>
                    <span className="total">$41,000.00</span>
                  </div>
                  <div className="order">
                    <span className="price">$51,255.00</span>
                    <span className="amount">1.50 BTC</span>
                    <span className="total">$76,882.50</span>
                  </div>
                  <div className="order">
                    <span className="price">$51,260.00</span>
                    <span className="amount">0.60 BTC</span>
                    <span className="total">$30,756.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'portfolio' && (
        <div className="portfolio-section">
          <div className="card">
            <h2 className="section-title">
              <i className="fas fa-chart-pie"></i>
              Portfolio Overview
            </h2>
            <div className="portfolio-summary">
              <div className="total-value">
                <span className="label">Total Portfolio Value</span>
                <span className="value">$50,376.38</span>
              </div>
              <div className="portfolio-chart">
                <div className="chart-placeholder">
                  <i className="fas fa-chart-pie"></i>
                  <p>Portfolio Allocation Chart</p>
                </div>
              </div>
            </div>
            
            <h3 className="sub-title">Your Assets</h3>
            <div className="assets-list">
              {portfolioData.map(asset => (
                <div key={asset.symbol} className="asset-item">
                  <div className="asset-info">
                    <div className="asset-symbol">{asset.symbol}</div>
                    <div className="asset-amount">{asset.amount}</div>
                  </div>
                  <div className="asset-value">${asset.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pools' && (
        <div className="pools-section">
          <div className="card">
            <h2 className="section-title">
              <i className="fas fa-water"></i>
              Liquidity Pools
            </h2>
            <div className="pools-grid">
              {poolData.map(pool => (
                <div key={pool.pair} className="pool-card">
                  <div className="pool-pair">{pool.pair}</div>
                  <div className="pool-metrics">
                    <div className="pool-metric">
                      <span className="label">TVL</span>
                      <span className="value">${pool.tvl.toLocaleString()}</span>
                    </div>
                    <div className="pool-metric">
                      <span className="label">APR</span>
                      <span className="value">{pool.apr}%</span>
                    </div>
                  </div>
                  <button className="pool-action">Add Liquidity</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="analytics-section">
          <div className="card">
            <h2 className="section-title">
              <i className="fas fa-chart-bar"></i>
              Market Analytics
            </h2>
            <div className="analytics-content">
              <div className="volume-chart">
                <h3>24h Trading Volume</h3>
                <div className="chart-placeholder">
                  <i className="fas fa-chart-bar"></i>
                  <p>Trading Volume Chart</p>
                </div>
              </div>
              <div className="market-stats">
                <h3>Market Statistics</h3>
                <div className="stats-grid">
                  <div className="stat">
                    <span className="label">Total Market Cap</span>
                    <span className="value">$1.24T</span>
                  </div>
                  <div className="stat">
                    <span className="label">24h Volume</span>
                    <span className="value">$42.8B</span>
                  </div>
                  <div className="stat">
                    <span className="label">BTC Dominance</span>
                    <span className="value">48.3%</span>
                  </div>
                  <div className="stat">
                    <span className="label">Active Pairs</span>
                    <span className="value">324</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="footer">
        <div className="footer-section">
          <div className="footer-title">Anomax</div>
          <p>The leading multichain trading platform with advanced matching algorithms and zero-knowledge proof technology for privacy-focused trading.</p>
          <div className="social-links">
            <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
            <a href="#" className="social-link"><i className="fab fa-discord"></i></a>
            <a href="#" className="social-link"><i className="fab fa-telegram"></i></a>
            <a href="#" className="social-link"><i className="fab fa-github"></i></a>
          </div>
        </div>
        
        <div className="footer-section">
          <div className="footer-title">Products</div>
          <div className="footer-links">
            <a href="#" className="footer-link">Spot Trading</a>
            <a href="#" className="footer-link">Derivatives</a>
            <a href="#" className="footer-link">Earn</a>
            <a href="#" className="footer-link">Liquidity Pools</a>
            <a href="#" className="footer-link">NFT Marketplace</a>
          </div>
        </div>
        
        <div className="footer-section">
          <div className="footer-title">Resources</div>
          <div className="footer-links">
            <a href="#" className="footer-link">Documentation</a>
            <a href="#" className="footer-link">API Reference</a>
            <a href="#" className="footer-link">Tutorials</a>
            <a href="#" className="footer-link">Blog</a>
            <a href="#" className="footer-link">Community</a>
          </div>
        </div>
        
        <div className="footer-section">
          <div className="footer-title">Newsletter</div>
          <p>Subscribe to our newsletter for the latest updates and features.</p>
          <div className="newsletter">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .anomax-app {
          background-color: #f7fafc;
          color: #2d3748;
          min-height: 100vh;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          margin-bottom: 20px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 28px;
          font-weight: 700;
          color: #e53e3e;
        }
        
        .nav-buttons {
          display: flex;
          gap: 15px;
          align-items: center;
        }
        
        .nav-button {
          background: #edf2f7;
          color: #4a5568;
          border: 1px solid #e2e8f0;
          padding: 10px 15px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }
        
        .nav-button:hover {
          background: #e2e8f0;
        }
        
        .wallet-connect {
          background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .wallet-connect:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(229, 62, 62, 0.3);
        }
        
        .wallet-connect.connected {
          background: #38a169;
        }
        
        .market-overview {
          margin-bottom: 30px;
        }
        
        .market-tickers {
          display: flex;
          overflow-x: auto;
          gap: 15px;
          padding: 15px 0;
        }
        
        .ticker {
          background: white;
          border-radius: 12px;
          padding: 15px;
          min-width: 180px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .ticker-symbol {
          font-weight: 600;
          font-size: 16px;
        }
        
        .ticker-price {
          font-size: 18px;
          font-weight: 700;
        }
        
        .ticker-change {
          font-size: 14px;
          font-weight: 500;
        }
        
        .ticker-change.positive {
          color: #38a169;
        }
        
        .ticker-change.negative {
          color: #e53e3e;
        }
        
        .mini-chart {
          display: flex;
          align-items: flex-end;
          gap: 2px;
          height: 25px;
          margin-top: 5px;
        }
        
        .chart-bar {
          width: 6px;
          background: #e53e3e;
          border-radius: 1px;
        }
        
        .stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          text-align: center;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #e53e3e;
          margin-bottom: 5px;
        }
        
        .stat-label {
          font-size: 14px;
          color: #718096;
        }
        
        .main-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          background: white;
          padding: 10px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        
        .main-tab {
          flex: 1;
          padding: 15px;
          border-radius: 8px;
          background: #f7fafc;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .main-tab.active {
          background: #e53e3e;
          color: white;
        }
        
        .main-tab:hover {
          background: #e53e3e;
          color: white;
        }
        
        .chain-logos {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin: 30px 0;
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        
        .chain-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #718096;
        }
        
        .chain-logo i {
          font-size: 28px;
          color: #e53e3e;
        }
        
        .trading-section {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .chart-container {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        
        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .chart-header h3 {
          font-size: 18px;
          font-weight: 600;
        }
        
        .chart-actions {
          display: flex;
          gap: 10px;
        }
        
        .chart-actions button {
          padding: 6px 12px;
          border-radius: 6px;
          background: #f7fafc;
          border: 1px solid #e2e8f0;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
        }
        
        .chart-actions button:hover {
          background: #e53e3e;
          color: white;
        }
        
        .price-chart {
          height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .chart-placeholder {
          text-align: center;
          color: #a0aec0;
        }
        
        .chart-placeholder i {
          font-size: 48px;
          margin-bottom: 10px;
        }
        
        .trading-interface {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .card {
          background: white;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        
        .section-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #2d3748;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          color: #718096;
        }
        
        .input-with-icon {
          position: relative;
        }
        
        .input-with-icon input, .input-with-icon select {
          width: 100%;
          padding: 14px 16px 14px 50px;
          border-radius: 12px;
          background: #f7fafc;
          border: 1px solid #e2e8f0;
          color: #2d3748;
          font-size: 16px;
        }
        
        .input-with-icon i {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 20px;
          color: #e53e3e;
        }
        
        .submit-btn {
          background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
          color: white;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          font-size: 16px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(229, 62, 62, 0.3);
        }
        
        .order-book {
          background: white;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          margin-bottom: 30px;
        }
        
        .order-book-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .bids h3, .asks h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .order-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .order {
          display: flex;
          justify-content: space-between;
          padding: 10px;
          border-radius: 8px;
          background: #f7fafc;
        }
        
        .bids .order {
          border-left: 3px solid #38a169;
        }
        
        .asks .order {
          border-left: 3px solid #e53e3e;
        }
        
        .price {
          font-weight: 600;
        }
        
        .amount {
          color: #718096;
        }
        
        .total {
          font-weight: 500;
        }
        
        .portfolio-section, .pools-section, .analytics-section {
          margin-bottom: 30px;
        }
        
        .portfolio-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .total-value {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .total-value .label {
          font-size: 14px;
          color: #718096;
          margin-bottom: 5px;
        }
        
        .total-value .value {
          font-size: 32px;
          font-weight: 700;
          color: #e53e3e;
        }
        
        .portfolio-chart {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f7fafc;
          border-radius: 12px;
        }
        
        .sub-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
          color: #2d3748;
        }
        
        .assets-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .asset-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: #f7fafc;
          border-radius: 12px;
        }
        
        .asset-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        
        .asset-symbol {
          font-weight: 600;
        }
        
        .asset-amount {
          font-size: 14px;
          color: #718096;
        }
        
        .asset-value {
          font-weight: 700;
          color: #2d3748;
        }
        
        .pools-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .pool-card {
          background: #f7fafc;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .pool-pair {
          font-size: 18px;
          font-weight: 600;
          color: #2d3748;
        }
        
        .pool-metrics {
          display: flex;
          justify-content: space-between;
        }
        
        .pool-metric {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        
        .pool-metric .label {
          font-size: 14px;
          color: #718096;
        }
        
        .pool-metric .value {
          font-weight: 600;
          color: #2d3748;
        }
        
        .pool-action {
          background: #e53e3e;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
        }
        
        .analytics-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
        }
        
        .volume-chart, .market-stats {
          background: #f7fafc;
          border-radius: 12px;
          padding: 20px;
        }
        
        .volume-chart h3, .market-stats h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .volume-chart .chart-placeholder {
          height: 250px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        
        .stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 15px;
          background: white;
          border-radius: 8px;
        }
        
        .stat .label {
          font-size: 14px;
          color: #718096;
        }
        
        .stat .value {
          font-weight: 600;
          color: #2d3748;
        }
        
        .footer {
          margin-top: 60px;
          padding: 30px 0;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 30px;
        }
        
        .footer-section {
          flex: 1;
          min-width: 200px;
        }
        
        .footer-title {
          font-weight: 600;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .footer-link {
          color: #718096;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-link:hover {
          color: #e53e3e;
        }
        
        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 15px;
        }
        
        .social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #f7fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e53e3e;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          background: #e53e3e;
          color: white;
        }
        
        .newsletter {
          display: flex;
          gap: 10px;
          margin-top: 15px;
        }
        
        .newsletter input {
          flex: 1;
          padding: 10px 15px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .newsletter button {
          background: #e53e3e;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 8px;
          cursor: pointer;
        }
        
        @media (max-width: 1024px) {
          .stats-bar {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .trading-section {
            grid-template-columns: 1fr;
          }
          
          .portfolio-summary {
            grid-template-columns: 1fr;
          }
          
          .analytics-content {
            grid-template-columns: 1fr;
          }
          
          .footer {
            flex-direction: column;
          }
        }
        
        @media (max-width: 768px) {
          .stats-bar {
            grid-template-columns: 1fr;
          }
          
          .main-tabs {
            flex-wrap: wrap;
          }
          
          .main-tab {
            flex: 1 0 40%;
          }
          
          .chain-logos {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}