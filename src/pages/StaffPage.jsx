import { useState } from "react";
import { Plus, Trash2, IndianRupee, Calendar, ChevronLeft, ChevronRight, CheckCheck, Eye, X } from "lucide-react";
import StaffModal from "../components/staff/StaffModal";
import SalaryModal from "../components/staff/SalaryModal";
import "./StaffPage.css";

const formatShortDate = (dateObj) =>
  dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function StaffPage({
  staffMembers,
  attendance,
  salaries,
  onAddStaff,
  onDeleteStaff,
  onMarkAttendance,
  onPaySalary,
}) {
  const todayStr = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [payingStaff, setPayingStaff] = useState(null);
  const [viewingLogStaff, setViewingLogStaff] = useState(null);

  const shiftDate = (days) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d.toISOString().split("T")[0]);
  };

  const dateAttendance = attendance.filter((a) => a.att_date === selectedDate);
  const totalMonthlyPayroll = staffMembers.reduce((sum, st) => sum + Number(st.monthly_salary || 0), 0);
  const totalPaid = salaries.reduce((sum, s) => sum + Number(s.amount || 0), 0);

  const getStatusForDate = (staffId) => {
    const rec = dateAttendance.find((a) => a.staff_id === staffId);
    return rec ? rec.status : null;
  };

  const getStaffPayroll = (st) => {
    const monthly = Number(st.monthly_salary || 0);
    const perDay = monthly / 30;
    const staffAtt = attendance.filter((a) => a.staff_id === st.id);

    const presentDays = staffAtt.filter((a) => a.status === "Present").length;
    const absentDays = staffAtt.filter((a) => a.status === "Absent").length;
    const halfDays = staffAtt.filter((a) => a.status === "Half-Day").length;

    const effectiveDays = presentDays + halfDays * 0.5;
    const earnedSalary = Math.round(effectiveDays * perDay);

    const paid = salaries
      .filter((s) => s.staff_id === st.id)
      .reduce((sum, s) => sum + Number(s.amount || 0), 0);

    const balanceDue = Math.max(0, earnedSalary - paid);
    const advancePaid = Math.max(0, paid - earnedSalary);

    const joinDate = st.joining_date ? new Date(st.joining_date) : new Date();
    const payDateObj = new Date(joinDate);
    payDateObj.setDate(joinDate.getDate() + 30);
    const daysSinceJoin = Math.max(
      0,
      Math.floor((new Date(todayStr) - joinDate) / (1000 * 60 * 60 * 24))
    );
    const isCycleComplete = daysSinceJoin >= 30 || staffAtt.length >= 30;

    const chrono = [...staffAtt].sort((a, b) => a.att_date.localeCompare(b.att_date));
    let running = 0;
    const dayLog = chrono.map((row, idx) => {
      const dayPay =
        row.status === "Present"
          ? perDay
          : row.status === "Half-Day"
          ? perDay / 2
          : 0;
      running += dayPay;
      return {
        ...row,
        dayNumber: idx + 1,
        dayPay: Math.round(dayPay),
        runningTotal: Math.round(running),
      };
    });

    return {
      monthly,
      perDay: Math.round(perDay),
      presentDays,
      absentDays,
      halfDays,
      effectiveDays,
      earnedSalary,
      paid,
      balanceDue,
      advancePaid,
      payDateLabel: formatShortDate(payDateObj),
      isCycleComplete,
      dayLog: dayLog.reverse(),
    };
  };

  const handleMarkAllPresent = async () => {
    const eligible = staffMembers.filter(
      (st) => !st.joining_date || selectedDate >= st.joining_date
    );
    await Promise.all(
      eligible.map((st) => onMarkAttendance(st.id, selectedDate, "Present"))
    );
  };

  const totalEarnedAll = staffMembers.reduce(
    (sum, st) => sum + getStaffPayroll(st).earnedSalary,
    0
  );

  const viewingPayroll = viewingLogStaff ? getStaffPayroll(viewingLogStaff) : null;

  return (
    <div className="staff-page">
      <div className="prod-hero-banner">
        <div className="prod-hero-left">
          <h2>Staff Attendance & 30-Day Payroll</h2>
          <p>Tracks total monthly salary, day-by-day earned wages, 30-day payout dates, and balances.</p>
        </div>

        <div className="prod-mini-stats">
          <div className="prod-stat-chip">
            <span>Total Staff</span>
            <strong>{staffMembers.length}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Monthly Payroll</span>
            <strong style={{ color: "#dc2626" }}>₹{totalMonthlyPayroll.toLocaleString("en-IN")}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Earned So Far</span>
            <strong style={{ color: "#0b1b3b" }}>₹{totalEarnedAll.toLocaleString("en-IN")}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Total Paid</span>
            <strong style={{ color: "#059669" }}>₹{totalPaid.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>

      <div className="prod-filter-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "#0b1b3b", display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Calendar size={16} color="#dc2626" /> Date:
          </span>

          <button type="button" onClick={() => shiftDate(-1)} className="att-btn" title="Previous Day">
            <ChevronLeft size={14} />
          </button>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="cat-add-input"
            style={{ width: "160px", padding: "7px 10px" }}
          />

          <button type="button" onClick={() => shiftDate(1)} className="att-btn" title="Next Day">
            <ChevronRight size={14} />
          </button>

          <button
            type="button"
            onClick={() => setSelectedDate(todayStr)}
            className="att-btn"
            style={{ color: "#dc2626", borderColor: "#fecaca" }}
          >
            Today
          </button>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {staffMembers.length > 0 && (
            <button
              type="button"
              onClick={handleMarkAllPresent}
              className="pay-btn-3d"
              style={{ padding: "10px 14px" }}
            >
              <CheckCheck size={15} /> Mark All Present
            </button>
          )}
          <button onClick={() => setStaffModalOpen(true)} className="add-primary-btn">
            <Plus size={17} /> Add Staff Member
          </button>
        </div>
      </div>

      <div className="table-card">
        {staffMembers.length === 0 ? (
          <p style={{ padding: "40px", textAlign: "center", color: "#64748b", fontSize: "14px" }}>
            No staff added yet. Click <strong>Add Staff Member</strong> to create staff login & track payroll.
          </p>
        ) : (
          <table className="prod-table">
            <thead>
              <tr>
                <th>Staff & 30-Day Cycle</th>
                <th>Phone & PIN</th>
                <th>Total Salary</th>
                <th>Earned So Far</th>
                <th>Paid / Balance</th>
                <th>Attendance ({selectedDate})</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffMembers.map((st) => {
                const status = getStatusForDate(st.id);
                const p = getStaffPayroll(st);
                const notJoinedYet = st.joining_date && selectedDate < st.joining_date;

                return (
                  <tr key={st.id}>
                    <td>
                      <strong>{st.name}</strong>
                      <div style={{ fontSize: "11.5px", color: "#64748b" }}>
                        {st.role} • Joined: <strong>{st.joining_date || "-"}</strong>
                      </div>
                      <div style={{ fontSize: "11px", marginTop: "3px", color: p.isCycleComplete ? "#059669" : "#2563eb", fontWeight: 700 }}>
                        {p.isCycleComplete ? "✓ 30 Days Done — Ready to Pay" : `30-Day Pay Date: ${p.payDateLabel}`}
                      </div>
                    </td>
                    <td>
                      <div>{st.phone}</div>
                      <span className="pin-chip">PIN: {st.pin}</span>
                    </td>
                    <td>
                      <div style={{ fontSize: "15px", fontWeight: 800, color: "#0b1b3b" }}>
                        ₹{p.monthly.toLocaleString("en-IN")}
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>
                        ₹{p.perDay}/day
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: "14.5px", fontWeight: 800, color: "#059669" }}>
                        ₹{p.earnedSalary.toLocaleString("en-IN")}
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>
                        {p.effectiveDays} / 30 days
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: "12px", color: "#059669", fontWeight: 700 }}>
                        Paid: ₹{p.paid.toLocaleString("en-IN")}
                      </div>
                      <div style={{ marginTop: "4px" }}>
                        {p.balanceDue > 0 ? (
                          <span className="status-pill status-low">
                            ₹{p.balanceDue.toLocaleString("en-IN")} Due
                          </span>
                        ) : p.advancePaid > 0 ? (
                          <span className="status-pill" style={{ background: "#eff6ff", color: "#2563eb" }}>
                            Advance: ₹{p.advancePaid.toLocaleString("en-IN")}
                          </span>
                        ) : (
                          <span className="status-pill status-ok">Settled ✓</span>
                        )}
                      </div>
                    </td>
                    <td>
                      {notJoinedYet ? (
                        <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: 600 }}>
                          Not joined yet (Joins {st.joining_date})
                        </span>
                      ) : (
                        <div>
                          <div className="att-pills-group">
                            <button
                              type="button"
                              onClick={() => onMarkAttendance(st.id, selectedDate, "Present")}
                              className={`att-btn ${status === "Present" ? "active-present" : ""}`}
                            >
                              Present
                            </button>
                            <button
                              type="button"
                              onClick={() => onMarkAttendance(st.id, selectedDate, "Absent")}
                              className={`att-btn ${status === "Absent" ? "active-absent" : ""}`}
                            >
                              Absent
                            </button>
                            <button
                              type="button"
                              onClick={() => onMarkAttendance(st.id, selectedDate, "Half-Day")}
                              className={`att-btn ${status === "Half-Day" ? "active-half" : ""}`}
                            >
                              Half-Day
                            </button>
                          </div>
                          <div style={{ fontSize: "11px", marginTop: "6px", color: "#64748b", fontWeight: 600 }}>
                            {status ? (
                              <span style={{ color: status === "Absent" ? "#dc2626" : status === "Present" ? "#059669" : "#d97706" }}>
                                ● {status}
                              </span>
                            ) : (
                              <span>○ Not marked</span>
                            )}{" "}
                            • <strong>{p.presentDays}P</strong> / <strong>{p.absentDays}A</strong> / <strong>{p.halfDays}H</strong>
                          </div>
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          type="button"
                          onClick={() => setViewingLogStaff(st)}
                          className="icon-action edit-btn"
                          title="View Day-by-Day Salary Log"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPayingStaff({
                              ...st,
                              monthlySalary: p.balanceDue > 0 ? p.balanceDue : p.earnedSalary || p.monthly,
                            })
                          }
                          className="pay-btn-3d"
                        >
                          <IndianRupee size={13} /> Pay
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteStaff(st.id)}
                          className="icon-action del-btn"
                          title="Remove Staff"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {salaries.length > 0 && (
        <div className="table-card" style={{ padding: "22px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "14px", color: "#0b1b3b" }}>
            Recent Salary Payouts
          </h3>
          <table className="prod-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Staff Name</th>
                <th>Total Salary</th>
                <th>Mode</th>
                <th>Note</th>
                <th>Amount Paid</th>
              </tr>
            </thead>
            <tbody>
              {salaries.slice(0, 10).map((sal) => {
                const st = staffMembers.find((m) => m.id === sal.staff_id);
                return (
                  <tr key={sal.id}>
                    <td>{sal.paid_date}</td>
                    <td><strong>{st?.name || "Staff"}</strong></td>
                    <td>
                      <strong>
                        {st ? `₹${Number(st.monthly_salary || 0).toLocaleString("en-IN")}` : "-"}
                      </strong>
                    </td>
                    <td><span className="status-pill status-ok">{sal.payment_mode}</span></td>
                    <td>{sal.note}</td>
                    <td><strong style={{ color: "#059669" }}>₹{Number(sal.amount).toLocaleString("en-IN")}</strong></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {viewingLogStaff && viewingPayroll && (
        <div className="modal-backdrop">
          <div className="modal-box" style={{ maxWidth: "580px" }}>
            <div className="modal-header">
              <div>
                <h3>{viewingLogStaff.name} — Day-by-Day Salary</h3>
                <p style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                  Total Salary: ₹{viewingPayroll.monthly.toLocaleString("en-IN")} (₹{viewingPayroll.perDay}/day) • Earned: ₹{viewingPayroll.earnedSalary.toLocaleString("en-IN")}
                </p>
              </div>
              <button type="button" onClick={() => setViewingLogStaff(null)} className="close-btn">
                <X size={16} />
              </button>
            </div>

            {viewingPayroll.dayLog.length === 0 ? (
              <p style={{ textAlign: "center", padding: "24px", color: "#64748b", fontSize: "13.5px" }}>
                No attendance marked yet for {viewingLogStaff.name}.
              </p>
            ) : (
              <div style={{ maxHeight: "340px", overflowY: "auto" }}>
                <table className="prod-table">
                  <thead>
                    <tr>
                      <th>Day & Date</th>
                      <th>Status</th>
                      <th>Day Pay</th>
                      <th>Running Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewingPayroll.dayLog.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <span className="sku-badge" style={{ marginRight: "6px" }}>Day {row.dayNumber}</span>
                          <strong>{row.att_date}</strong>
                        </td>
                        <td>
                          <span className={`status-pill ${row.status === "Absent" ? "status-low" : "status-ok"}`}>
                            {row.status}
                          </span>
                        </td>
                        <td>
                          <strong style={{ color: row.dayPay > 0 ? "#059669" : "#dc2626" }}>
                            {row.dayPay > 0 ? `+₹${row.dayPay}` : "₹0"}
                          </strong>
                        </td>
                        <td><strong>₹{row.runningTotal.toLocaleString("en-IN")}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {staffModalOpen && (
        <StaffModal
          onSave={async (data) => {
            const ok = await onAddStaff(data);
            if (ok) setStaffModalOpen(false);
          }}
          onClose={() => setStaffModalOpen(false)}
        />
      )}

      <SalaryModal
        staff={payingStaff}
        onPay={async (payData) => {
          const ok = await onPaySalary(payData);
          if (ok) setPayingStaff(null);
        }}
        onClose={() => setPayingStaff(null)}
      />
    </div>
  );
}