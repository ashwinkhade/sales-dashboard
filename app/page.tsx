"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type Month = { label: string; revenue: number; orders: number };

const monthlyData: Month[] = [
  { label: "Mar", revenue: 0.24, orders: 1.7 },
  { label: "Apr", revenue: 0.34, orders: 2.3 },
  { label: "May", revenue: 0.49, orders: 3.5 },
  { label: "Jun", revenue: 0.42, orders: 3.1 },
  { label: "Jul", revenue: 0.48, orders: 3.9 },
  { label: "Aug", revenue: 0.55, orders: 4.2 },
  { label: "Sep", revenue: 0.61, orders: 4.1 },
  { label: "Oct", revenue: 0.65, orders: 4.5 },
  { label: "Nov", revenue: 1.17, orders: 7.3 },
  { label: "Dec", revenue: 0.29, orders: 2.2 },
];

const sellerStates = [
  { state: "SP", name: "São Paulo", revenue: 3.26 },
  { state: "MG", name: "Minas Gerais", revenue: 0.41 },
  { state: "PR", name: "Paraná", revenue: 0.41 },
  { state: "RJ", name: "Rio de Janeiro", revenue: 0.28 },
  { state: "SC", name: "Santa Catarina", revenue: 0.24 },
  { state: "RS", name: "Rio Grande do Sul", revenue: 0.19 },
  { state: "BA", name: "Bahia", revenue: 0.12 },
  { state: "GO", name: "Goiás", revenue: 0.09 },
];

const paymentData = [
  { name: "Credit card", value: 4.58, color: "#35c6ee" },
  { name: "Boleto", value: 1.13, color: "#6578ff" },
  { name: "Voucher", value: 0.14, color: "#be8cff" },
  { name: "Debit card", value: 0.03, color: "#ff9cbd" },
];

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`;

function Icon({ name }: { name: "grid" | "chart" | "box" | "users" | "settings" | "search" | "bell" | "download" | "calendar" | "chevron" }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    chart: <><path d="M4 19V5"/><path d="M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
    box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3.5 20v-1.5A5.5 5.5 0 0 1 9 13h1"/><path d="M16 11a3 3 0 1 0 0-6M15 14a5 5 0 0 1 5.5 5v1"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.9-1.1 1.9-1.4-.5a8 8 0 0 1-1.7 1l-.2 1.5h-2.2l-.3-1.5a8 8 0 0 1-1.8-.9l-1.3.6-1.2-1.9 1.1-1a8 8 0 0 1-.1-2l-1.2-.8 1-2 1.4.4a8 8 0 0 1 1.8-1l.2-1.5h2.2l.3 1.5a8 8 0 0 1 1.7.9l1.4-.5 1.1 1.9-1.1 1a8 8 0 0 1 .2 1.9Z"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v4h16v-4"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    chevron: <path d="m7 10 5 5 5-5"/>,
  };
  return <svg {...common} aria-hidden="true">{paths[name]}</svg>;
}

function AreaChart({ data, metric }: { data: Month[]; metric: "revenue" | "orders" }) {
  const values = data.map((item) => item[metric]);
  const max = Math.max(...values, 1);
  const points = values.map((value, index) => {
    const x = data.length === 1 ? 50 : 5 + (index / (data.length - 1)) * 90;
    const y = 88 - (value / max) * 70;
    return { x, y, value, label: data[index].label };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `5,90 ${line} 95,90`;
  return (
    <div className="area-chart">
      <div className="chart-y-labels"><span>{metric === "revenue" ? "1.2M" : "8K"}</span><span>{metric === "revenue" ? "0.8M" : "5K"}</span><span>{metric === "revenue" ? "0.4M" : "2K"}</span><span>0</span></div>
      <svg className="area-svg" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`${metric} by month`}>
        <defs><linearGradient id={`fill-${metric}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#22c5dc" stopOpacity=".26"/><stop offset="100%" stopColor="#22c5dc" stopOpacity=".015"/></linearGradient></defs>
        {[20, 43, 66, 90].map((y) => <line key={y} x1="5" x2="95" y1={y} y2={y} className="grid-line" />)}
        <polygon points={area} fill={`url(#fill-${metric})`} />
        <polyline points={line} fill="none" className="chart-line" />
        {points.map((point) => <g key={point.label}><circle cx={point.x} cy={point.y} r=".8" className="chart-dot" /><text x={point.x} y={point.y - 2.4} textAnchor="middle" className="chart-point-label">{metric === "revenue" ? `${point.value.toFixed(2)}M` : `${point.value.toFixed(1)}K`}</text></g>)}
      </svg>
      <div className="chart-x-labels">{points.map((point) => <span key={point.label}>{point.label}</span>)}</div>
    </div>
  );
}

function PaymentDonut({ paymentFilter }: { paymentFilter: string }) {
  const total = paymentData.reduce((sum, item) => sum + item.value, 0);
  const selected = paymentData.find((item) => item.name === paymentFilter);
  let start = 0;
  const segments = paymentData.map((item) => {
    const length = (item.value / total) * 100;
    const segment = `${item.color} ${start}% ${start + length}%`;
    start += length;
    return segment;
  });
  return <div className="donut-wrap"><div className="donut" style={{ background: selected ? selected.color : `conic-gradient(${segments.join(", ")})` }}><div className="donut-hole"><strong>R$ {(selected?.value ?? total).toFixed(2)}M</strong><span>{selected ? selected.name : "Payment value"}</span></div></div></div>;
}

export default function Home() {
  const [stateFilter, setStateFilter] = useState("All states");
  const [paymentFilter, setPaymentFilter] = useState("All payments");
  const [period, setPeriod] = useState("Full year");
  const [search, setSearch] = useState("");

  const visibleMonths = useMemo(() => {
    if (period === "Last 6 months") return monthlyData.slice(-6);
    if (period === "First 6 months") return monthlyData.slice(0, 6);
    return monthlyData;
  }, [period]);
  const visibleStates = sellerStates.filter((item) => `${item.state} ${item.name}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="Northstar home"><span className="brand-mark">N</span><span className="brand-name">northstar<span>commerce</span></span></a>
        <div className="workspace-switch"><div className="workspace-avatar">N</div><div><b>Northstar Store</b><span>Business workspace</span></div><Icon name="chevron" /></div>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><Icon name="grid" /> Overview</a>
          <a className="nav-item" href="#revenue"><Icon name="chart" /> Analytics</a>
          <a className="nav-item" href="#orders"><Icon name="box" /> Orders <span className="nav-count">12</span></a>
          <a className="nav-item" href="#sellers"><Icon name="users" /> Sellers</a>
        </nav>
        <div className="side-label side-label-lower">PREFERENCES</div>
        <nav className="side-nav"><a className="nav-item" href="#settings"><Icon name="settings" /> Settings</a></nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><b>Need a hand?</b><p>Visit our help center for quick answers.</p><a href="mailto:hello@example.com">Get support <span>↗</span></a></div><div className="profile"><div className="profile-avatar">AK</div><div><b>Ashwin Khade</b><span>Store administrator</span></div><button className="more-button" aria-label="Profile options">···</button></div></div>
      </aside>

      <section className="main-content" id="overview">
        <header className="topbar"><div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Overview</strong></div><div className="top-actions"><label className="search-box"><Icon name="search" /><input aria-label="Search dashboard" placeholder="Search anything..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label><button className="icon-button notification-button" aria-label="Notifications"><Icon name="bell" /><i /></button><div className="top-avatar">AK</div></div></header>

        <div className="page-wrap">
          <div className="page-heading"><div><div className="eyebrow">MONDAY, DECEMBER 18, 2017 <span className="live-dot" /> LIVE OVERVIEW</div><h1>Sales performance</h1><p className="heading-subtitle">Here&apos;s what&apos;s happening with your store today.</p></div><div className="heading-actions"><button className="button-secondary" onClick={() => window.print()}><Icon name="download" /> Export report</button><button className="button-primary"><span>＋</span> New report</button></div></div>

          <section className="filter-row" aria-label="Dashboard filters"><div className="filter-label"><Icon name="calendar" /><span>Date range</span></div><select aria-label="Date range" value={period} onChange={(event) => setPeriod(event.target.value)}><option>Full year</option><option>Last 6 months</option><option>First 6 months</option></select><span className="filter-divider" /><label className="filter-label"><span className="filter-dot state-dot" /> Seller state</label><select aria-label="Seller state" value={stateFilter} onChange={(event) => setStateFilter(event.target.value)}><option>All states</option>{sellerStates.map((item) => <option key={item.state}>{item.state}</option>)}</select><span className="filter-divider" /><label className="filter-label"><span className="filter-dot pay-dot" /> Payment</label><select aria-label="Payment type" value={paymentFilter} onChange={(event) => setPaymentFilter(event.target.value)}><option>All payments</option>{paymentData.map((item) => <option key={item.name}>{item.name}</option>)}</select><button className="clear-filters" onClick={() => { setStateFilter("All states"); setPaymentFilter("All payments"); setPeriod("Full year"); setSearch(""); }}>Reset</button></section>

          <section className="kpi-grid" aria-label="Key performance indicators">
            <article className="kpi-card"><div className="kpi-top"><span className="kpi-label">Delivered revenue</span><span className="kpi-icon revenue-icon">↗</span></div><strong className="kpi-value">R$ 5.07<span>M</span></strong><div className="kpi-foot"><span className="trend-up">↑ 12.8%</span><span>vs. previous period</span><div className="sparkline spark-a">▁▂▂▄▃▅▄▆▇▆</div></div></article>
            <article className="kpi-card"><div className="kpi-top"><span className="kpi-label">Total delivered</span><span className="kpi-icon orders-icon">▤</span></div><strong className="kpi-value">36,813</strong><div className="kpi-foot"><span className="trend-up">↑ 8.2%</span><span>vs. previous period</span><div className="sparkline spark-b">▁▂▃▂▄▃▅▄▆▇</div></div></article>
            <article className="kpi-card"><div className="kpi-top"><span className="kpi-label">Average order value</span><span className="kpi-icon value-icon">◉</span></div><strong className="kpi-value">R$ 137<span>.59</span></strong><div className="kpi-foot"><span className="trend-up">↑ 4.6%</span><span>vs. previous period</span><div className="sparkline spark-c">▂▃▂▄▃▄▅▄▆▅</div></div></article>
            <article className="kpi-card"><div className="kpi-top"><span className="kpi-label">Delivered order items</span><span className="kpi-icon items-icon">▧</span></div><strong className="kpi-value">42,050</strong><div className="kpi-foot"><span className="trend-up">↑ 9.4%</span><span>vs. previous period</span><div className="sparkline spark-d">▁▂▂▃▄▃▄▅▇▆</div></div></article>
          </section>

          <section className="chart-grid">
            <article className="panel revenue-panel" id="revenue"><div className="panel-heading"><div><div className="panel-kicker">PERFORMANCE</div><h2>Monthly revenue</h2><p>Delivered order value over time</p></div><button className="select-pill" aria-label="Revenue chart period">2017 <Icon name="chevron" /></button></div><div className="chart-legend"><span className="legend-mark revenue-legend" /> Revenue <strong>R$ 5.07M</strong></div><AreaChart data={visibleMonths} metric="revenue" /><div className="panel-bottom"><span><i className="tiny-status" /> Revenue is up <b>12.8%</b> compared with the prior period</span><a href="#orders">View report <span>→</span></a></div></article>

            <article className="panel state-panel" id="sellers"><div className="panel-heading"><div><div className="panel-kicker">GEOGRAPHY</div><h2>Revenue by seller state</h2><p>Top locations by delivered revenue</p></div><button className="dots-button" aria-label="More state chart options">···</button></div><div className="state-chart">{(stateFilter === "All states" ? visibleStates.slice(0, 5) : visibleStates.filter((item) => item.state === stateFilter)).map((item) => <div className="state-row" key={item.state} title={item.name}><span className="state-code">{item.state}</span><div className="bar-track"><div className="bar-fill" style={{ width: `${(item.revenue / 3.26) * 100}%` }} /></div><span className="state-value">R$ {item.revenue.toFixed(2)}M</span></div>)}{visibleStates.length === 0 && <p className="empty-state">No matching states.</p>}</div><div className="panel-bottom"><span><span className="legend-mark state-legend" /> Top 5 of 27 seller states</span><a href="#sellers">All locations <span>→</span></a></div></article>

            <article className="panel payment-panel"><div className="panel-heading"><div><div className="panel-kicker">BREAKDOWN</div><h2>Payment methods</h2><p>Share of total payment value</p></div><button className="dots-button" aria-label="More payment chart options">···</button></div><div className="payment-content"><PaymentDonut paymentFilter={paymentFilter} /><div className="payment-legend">{paymentData.filter((item) => paymentFilter === "All payments" || item.name === paymentFilter).map((item) => <div className="payment-legend-row" key={item.name}><span className="payment-swatch" style={{ background: item.color }} /><span>{item.name}</span><strong>R$ {item.value.toFixed(2)}M</strong><small>{((item.value / 5.88) * 100).toFixed(1)}%</small></div>)}</div></div><div className="panel-bottom"><span>Across all delivered orders</span><a href="#payment-details">Payment details <span>→</span></a></div></article>

            <article className="panel orders-panel" id="orders"><div className="panel-heading"><div><div className="panel-kicker">VOLUME</div><h2>Delivered orders</h2><p>Number of orders completed each month</p></div><button className="select-pill" aria-label="Order chart period">Monthly <Icon name="chevron" /></button></div><div className="chart-legend"><span className="legend-mark orders-legend" /> Orders <strong>36,813</strong></div><AreaChart data={visibleMonths} metric="orders" /><div className="panel-bottom"><span><i className="tiny-status" /> Peak month <b>November</b> with 7.3K orders</span><a href="#orders">View report <span>→</span></a></div></article>
          </section>

          <section className="bottom-row"><div className="insight-card"><div className="insight-icon">✦</div><div><b>Your store is growing steadily</b><p>Revenue increased 12.8% this period, with São Paulo accounting for the largest share of delivered sales.</p></div><a href="#revenue" aria-label="Read sales insight">→</a></div><div className="data-note">Dashboard preview with sample figures inspired by the reference image. Replace these with your own sales data when ready.</div></section>
          <footer className="page-footer"><span>© 2017 Northstar Commerce</span><span>Sales overview <i /> Updated just now</span></footer>
        </div>
      </section>
    </main>
  );
}
