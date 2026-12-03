import { TrendingUp, TrendingDown } from "lucide-react";
import "./StatCard.css";

export default function StatCard({
  label,
  value,
  trend,
  trendUp = true,
  subtext = "Than Last Month",
  icon: Icon,
  gradient = "purple",
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon-squircle grad-${gradient}`}>
        <Icon size={19} />
      </div>
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{value}</h3>
      <div className="stat-trend">
        <span className={trendUp ? "trend-up" : "trend-down"}>
          {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {trend}
        </span>
        <span>{subtext}</span>
      </div>
    </div>
  );
}