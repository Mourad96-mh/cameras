const KEY = "neutron_africa_leads";

export function saveLead(data) {
  const leads = getLeads();
  leads.push({ ...data, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(KEY, JSON.stringify(leads));
}

export function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function deleteLead(id) {
  const leads = getLeads().filter((l) => l.id !== id);
  localStorage.setItem(KEY, JSON.stringify(leads));
}

export function exportCSV() {
  const leads = getLeads();
  if (!leads.length) return;

  const headers = ["Date", "Name", "Email", "Phone", "Message"];
  const rows = leads.map((l) => [
    new Date(l.date).toLocaleString(),
    l.name,
    l.email,
    l.phone || "",
    (l.msg || "").replace(/\n/g, " "),
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `neutron_africa-leads-${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
