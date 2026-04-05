import { useState, useEffect } from "react";
import { getLeads, deleteLead, exportCSV } from "../utils/leads";

export default function LeadsPanel({ onClose }) {
  const [leads, setLeads] = useState(getLeads);

  const refresh = () => setLeads(getLeads());

  const handleDelete = (id) => {
    if (confirm("Delete this lead?")) {
      deleteLead(id);
      refresh();
    }
  };

  // close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="leads-overlay" onClick={onClose}>
      <div className="leads-panel" onClick={(e) => e.stopPropagation()}>
        <div className="leads-header">
          <div>
            <h2 className="leads-title">Client Leads</h2>
            <p className="leads-count">{leads.length} submission{leads.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="leads-actions">
            <button className="btn btn-outline btn-sm" onClick={exportCSV}>
              Export CSV
            </button>
            <button className="leads-close" onClick={onClose}>✕</button>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="leads-empty">
            <span>📭</span>
            <p>No leads yet. Submissions from the contact form will appear here.</p>
          </div>
        ) : (
          <div className="leads-table-wrap">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[...leads].reverse().map((lead) => (
                  <tr key={lead.id}>
                    <td className="leads-date">{new Date(lead.date).toLocaleDateString()}<br/><span>{new Date(lead.date).toLocaleTimeString()}</span></td>
                    <td className="leads-name">{lead.name}</td>
                    <td><a href={`mailto:${lead.email}`}>{lead.email}</a></td>
                    <td>{lead.phone || "—"}</td>
                    <td className="leads-msg">{lead.msg}</td>
                    <td>
                      <button className="leads-del" onClick={() => handleDelete(lead.id)} title="Delete">🗑</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
