import { useState, useEffect, useCallback } from "react";
import { Boxes, LogOut, RefreshCw, CalendarCheck, CalendarX, Clock, IndianRupee } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import "./StaffPortalPage.css";

const staffLogoThemes = [
  "staff-logo-crimson",
  "staff-logo-ocean",
  "staff-logo-emerald",
  "staff-logo-violet",
];

export default function StaffPortalPage({ staffSession, onLogout }) {
  const [liveData, setLiveData] = useState(staffSession);
  const [syncing, setSyncing] = useState(false);
  const [logoIdx, setLogoIdx] = useState(0);

  const [now, setNow] = useState(() => new Date());
  const [count, setCount] = useState(30);
  const [unit, setUnit] = useState("days");
  const [attFilter, setAttFilter] = useState("All");

  const syncPortal = useCallback(async () => {
    const creds = staffSession.credentials;
    if (!creds?.phone || !creds?.pin) return;
    setSyncing(true);
    try {
      const { data, error } = await supabase.rpc("get_staff_portal", {
        p_phone: creds.phone,
        p_pin: creds.pin,
      });
      if (!error && data) {
        setLiveData({ ...data, credentials: creds });
      }
    } finally {
      setSyncing(false);
    }
  }, [staffSession.credentials]);

  useEffect(() => {
    const clockTimer = setInterval(() => setNow(new Date()), 1000);
    const syncTimer = setInterval(() => syncPortal(), 5000);
    return () => {
      clearInterval(clockTimer);
      clearInterval(syncTimer);
    };
  }, [syncPortal]);

  const { staff, attendance, salaries } = liveData;

  const safeCount = Math.max(1, Number(count) || 1);
  const startDate = new Date(now);
  if (unit === "days") startDate.setDate(now.getDate() - safeCount);
  if (unit === "months") startDate.setMonth(now.getMonth() - safeCount);
  if (unit === "years") startDate.setFullYear(now.getFullYear() - safeCount);

  const inRange = (dateStr) => {
    if (unit === "all") return true;
    return new Date(dateStr) >= startDate;
  };

  const monthlySalary = Number(staff.monthly_salary || 0);
  const perDayRate = monthlySalary / 30;
  const roundedPerDay = Math.round(perDayRate);
  const halfDayRate = Math.round(perDayRate / 2);

  const chronological = [...attendance].sort((a, b) => a.att_date.localeCompare(b.att_date));
  const { list: enrichedChrono, total: totalEarnedExact } = chronological.reduce(
    (acc, row, index) => {
      const dayEarned =
        row.status === "Present"
          ? perDayRate
          : row.status === "Half-Day"
          ? perDayRate / 2
          : 0;
      const nextTotal = acc.total + dayEarned;
      return {
        total: nextTotal,
        list: [
          ...acc.list,
          {
            ...row,
            dayNumber: index + 1,
            dayEarned: Math.round(dayEarned),
            runningTotal: Math.round(nextTotal),
          },
        ],
      };
    },
    { list: [], total: 0 }
  );

  const filteredAttendance = [...enrichedChrono].reverse().filter((a) => inRange(a.att_date));
  const displayedAttendance = filteredAttendance.filter(
    (a) => attFilter === "All" || a.status === attFilter
  );
  const filteredSalaries = salaries.filter((s) => inRange(s.paid_date));

  const presentDays = filteredAttendance.filter((a) => a.status === "Present").length;
  const absentDays = filteredAttendance.filter((a) => a.status === "Absent").length;
  const halfDays = filteredAttendance.filter((a) => a.status === "Half-Day").length;
  const effectiveDays = presentDays + halfDays * 0.5;
  const progressPct = Math.min(100, Math.round((effectiveDays / 30) * 100));

  const earnedAllTime = Math.round(totalEarnedExact);
  const totalReceivedAllTime = salaries.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  const balanceDue = Math.max(0, earnedAllTime - totalReceivedAllTime);
  const advancePaid = Math.max(0, totalReceivedAllTime - earnedAllTime);

  const joinDateObj = staff.joining_date ? new Date(staff.joining_date) : new Date();
  const payDateObj = new Date(joinDateObj);
  payDateObj.setDate(joinDateObj.getDate() + 30);
  const payDateLabel = payDateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const timeStr = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  return (
    <div className="staff-portal-wrap">
      <header className="staff-portal-nav">
        <div className="staff-portal-nav-inner">
          <div
            className={`staff-brand-btn ${staffLogoThemes[logoIdx]}`}
            onClick={() => setLogoIdx((prev) => (prev + 1) % staffLogoThemes.length)}
            title="Click to switch 3D logo color"
          >
            <div className="staff-brand-cube">
              <Boxes size={21} />
            </div>
            <div>
              <p style={{ fontSize: "19px", fontWeight: 900, color: "#0b1b3b", lineHeight: 1.1 }}>
                Stock<span className="staff-flow-accent">Flow</span>{" "}
                <span style={{ fontSize: "11.5px", background: "#fef2f2", color: "#dc2626", padding: "3px 9px", borderRadius: "999px", border: "1px solid #fecaca", verticalAlign: "middle" }}>
                  Employee Portal
                </span>
              </p>
              <p style={{ fontSize: "11.5px", color: "#64748b", fontWeight: 700, marginTop: "2px" }}>
                {staff.store_name}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button type="button" onClick={syncPortal} className="staff-sync-btn">
              <RefreshCw size={14} /> {syncing ? "Syncing..." : "Live Sync"}
            </button>
            <button onClick={onLogout} className="add-primary-btn">
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="staff-portal-main">
        <div className="staff-hero-3d">
          <div className="staff-hero-top">
            <div className="staff-hero-left">
              <div className="staff-live-badge">
                <span className="live-dot" />
                LIVE AUTO-SYNC • {dateStr} • {timeStr}
              </div>
              <h2>Hello, {staff.name} 👋</h2>
              <div className="staff-hero-meta">
                <span className="staff-meta-pill">Role: <strong>{staff.role}</strong></span>
                <span className="staff-meta-pill">Joined: <strong style={{ color: "#dc2626" }}>{staff.joining_date || "-"}</strong></span>
                <span className="staff-meta-pill">30-Day Pay Date: <strong style={{ color: "#0b1b3b" }}>{payDateLabel}</strong></span>
                <span className="staff-meta-pill">
                  Total Salary: <strong style={{ color: "#059669" }}>₹{monthlySalary.toLocaleString("en-IN")}</strong> (₹{roundedPerDay}/day)
                </span>
              </div>
            </div>

            <div className="staff-hero-right">
              <div className="staff-earned-box">
                <span>Earned So Far</span>
                <strong>₹{earnedAllTime.toLocaleString("en-IN")}</strong>
              </div>

              <div className="staff-period-glass">
                <span>Period:</span>
                {unit !== "all" && (
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                    style={{ width: "56px", textAlign: "center" }}
                  />
                )}
                <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                  <option value="days">Day(s)</option>
                  <option value="months">Month(s)</option>
                  <option value="years">Year(s)</option>
                  <option value="all">All Time</option>
                </select>
              </div>
            </div>
          </div>

          <div className="cycle-progress-wrap">
            <div className="cycle-progress-head">
              <span>30-Day Salary Cycle Progress ({effectiveDays} / 30 Days Completed)</span>
              <span style={{ color: "#dc2626" }}>{progressPct}%</span>
            </div>
            <div className="cycle-track">
              <div className="cycle-fill" style={{ width: `${Math.max(progressPct, 3)}%` }} />
            </div>
          </div>
        </div>

        <div className="staff-kpi-grid">
          <div className="staff-kpi-card kpi-top-emerald">
            <div>
              <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 700, letterSpacing: "0.4px" }}>DAYS PRESENT</p>
              <h3 style={{ fontSize: "30px", fontWeight: 800, color: "#059669", marginTop: "4px" }}>{presentDays}</h3>
              <p style={{ fontSize: "11px", color: "#059669", fontWeight: 700 }}>+₹{roundedPerDay}/day</p>
            </div>
            <div className="stat-icon-squircle grad-cyan" style={{ marginBottom: 0 }}><CalendarCheck size={20} /></div>
          </div>

          <div className="staff-kpi-card kpi-top-rose">
            <div>
              <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 700, letterSpacing: "0.4px" }}>DAYS ABSENT</p>
              <h3 style={{ fontSize: "30px", fontWeight: 800, color: "#dc2626", marginTop: "4px" }}>{absentDays}</h3>
              <p style={{ fontSize: "11px", color: "#dc2626", fontWeight: 700 }}>₹0 Earned</p>
            </div>
            <div className="stat-icon-squircle grad-lime" style={{ marginBottom: 0 }}><CalendarX size={20} /></div>
          </div>

          <div className="staff-kpi-card kpi-top-amber">
            <div>
              <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 700, letterSpacing: "0.4px" }}>HALF DAYS</p>
              <h3 style={{ fontSize: "30px", fontWeight: 800, color: "#d97706", marginTop: "4px" }}>{halfDays}</h3>
              <p style={{ fontSize: "11px", color: "#d97706", fontWeight: 700 }}>+₹{halfDayRate}/day</p>
            </div>
            <div className="stat-icon-squircle grad-purple" style={{ marginBottom: 0 }}><Clock size={20} /></div>
          </div>

          <div className="staff-kpi-card kpi-top-indigo">
            <div>
              <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 700, letterSpacing: "0.4px" }}>BALANCE / ADVANCE</p>
              <h3 style={{ fontSize: "24px", fontWeight: 800, color: balanceDue > 0 ? "#dc2626" : "#059669", marginTop: "4px" }}>
                {balanceDue > 0
                  ? `₹${balanceDue.toLocaleString("en-IN")}`
                  : advancePaid > 0
                  ? `₹${advancePaid.toLocaleString("en-IN")}`
                  : "₹0"}
              </h3>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", marginTop: "2px" }}>
                {balanceDue > 0 ? "Balance Due" : advancePaid > 0 ? "Advance Taken" : "All Settled ✓"}
              </p>
            </div>
            <div className="stat-icon-squircle grad-blue" style={{ marginBottom: 0 }}><IndianRupee size={20} /></div>
          </div>
        </div>

        <div className="staff-split-grid">
          <div className="staff-section-card">
            <div className="staff-panel-head">
              <h3 style={{ fontSize: "16.5px", fontWeight: 800, color: "#0b1b3b" }}>Day-by-Day Salary Timeline</h3>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {["All", "Absent", "Present", "Half-Day"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setAttFilter(st)}
                    className={`cat-filter-pill ${attFilter === st ? "active" : ""}`}
                    style={{ padding: "5px 12px", fontSize: "11.5px" }}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {displayedAttendance.length === 0 ? (
              <p style={{ textAlign: "center", padding: "32px 10px", color: "#64748b", fontSize: "13.5px" }}>
                No attendance records found for this filter.
              </p>
            ) : (
              <div className="day-timeline-list">
                {displayedAttendance.map((a) => (
                  <div
                    key={a.id}
                    className={`day-timeline-row ${
                      a.status === "Absent"
                        ? "row-absent"
                        : a.status === "Half-Day"
                        ? "row-half"
                        : ""
                    }`}
                  >
                    <div>
                      <span className="day-num-badge">Day {a.dayNumber}</span>
                      <strong style={{ fontSize: "13.5px", color: "#0b1b3b" }}>{a.att_date}</strong>
                      <span
                        className={`status-pill ${a.status === "Absent" ? "status-low" : "status-ok"}`}
                        style={{
                          marginLeft: "10px",
                          ...(a.status === "Half-Day" ? { background: "#fef3c7", color: "#b45309" } : {}),
                        }}
                      >
                        {a.status}
                      </span>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "14px", fontWeight: 800, color: a.dayEarned > 0 ? "#059669" : "#dc2626" }}>
                        {a.dayEarned > 0 ? `+₹${a.dayEarned}` : "₹0"}
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>
                        Total: ₹{a.runningTotal.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="staff-section-card">
            <div className="staff-panel-head">
              <h3 style={{ fontSize: "16.5px", fontWeight: 800, color: "#0b1b3b" }}>Salary Paid History</h3>
              <span style={{ fontSize: "12px", fontWeight: 800, color: "#059669", background: "#dcfce7", padding: "4px 11px", borderRadius: "999px" }}>
                Total Paid: ₹{totalReceivedAllTime.toLocaleString("en-IN")}
              </span>
            </div>

            {filteredSalaries.length === 0 ? (
              <p style={{ textAlign: "center", padding: "32px 10px", color: "#64748b", fontSize: "13.5px" }}>
                No salary payouts recorded in this period yet.
              </p>
            ) : (
              <div>
                {filteredSalaries.map((sal) => (
                  <div key={sal.id} className="payout-card-item">
                    <div>
                      <strong style={{ fontSize: "14px", color: "#0b1b3b" }}>{sal.note}</strong>
                      <div style={{ fontSize: "12px", color: "#475569", marginTop: "3px" }}>
                        {sal.paid_date} • <strong>{sal.payment_mode}</strong>
                      </div>
                    </div>
                    <strong style={{ fontSize: "18px", color: "#059669" }}>
                      +₹{Number(sal.amount).toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}