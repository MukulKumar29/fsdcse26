import { useEffect, useState } from "react";

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Study", "Other"];
const LOOK = {
  Food: ["🍔", "#f97316"], Travel: ["✈️", "#0ea5e9"], Bills: ["🧾", "#8b5cf6"],
  Shopping: ["🛍️", "#ec4899"], Study: ["📚", "#10b981"], Other: ["📦", "#64748b"],
};
const today = () => new Date().toLocaleDateString("en-CA");
const blank = () => ({ title: "", amount: "", category: "Food", date: today() });
const rupees = (n) => n.toLocaleString("en-IN", { style: "currency", currency: "INR" });

async function api(path = "", method = "GET", body) {
  const res = await fetch(`/api/expenses${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [category, setCategory] = useState("All");
  const [month, setMonth] = useState("");
  const [error, setError] = useState("");

  const load = async () => setExpenses(await api());

  useEffect(() => {
    load().catch(() => setError("Could not load expenses. Check that the server is running."));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(blank());
    setEditId(null);
  };

  async function run(action) {
    try {
      setError("");
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function submit(e) {
    e.preventDefault();
    run(async () => {
      await api(editId ? `/${editId}` : "", editId ? "PUT" : "POST", { ...form, amount: Number(form.amount) });
      reset();
    });
  }

  function remove(x) {
    if (!window.confirm(`Delete "${x.title}"?`)) return;
    run(async () => {
      await api(`/${x._id}`, "DELETE");
      if (editId === x._id) reset();
    });
  }

  function edit({ _id, title, amount, category, date }) {
    setEditId(_id);
    setForm({ title, amount, category, date });
    window.scrollTo(0, 0);
  }

  const shown = expenses.filter(
    (x) => (category === "All" || x.category === category) && x.date.startsWith(month)
  );
  const total = shown.reduce((sum, x) => sum + x.amount, 0);
  const byCategory = CATEGORIES.map((c) => [
    c,
    shown.filter((x) => x.category === c).reduce((sum, x) => sum + x.amount, 0),
  ]).filter(([, sum]) => sum > 0);

  const top = [...byCategory].sort((a, b) => b[1] - a[1])[0];
  let angle = 0;
  const slices = byCategory.map(([c, sum]) => {
    const from = angle;
    angle += (sum / total) * 360;
    return `${LOOK[c][1]} ${from}deg ${angle}deg`;
  });

  return (
    <main>
      <header>
        <h1>💰 Expense Tracker</h1>
        <p>Know where your money goes</p>
        <div className="stats">
          <div><span>Total spent</span><strong>{rupees(total)}</strong></div>
          <div><span>Entries</span><strong>{shown.length}</strong></div>
          <div><span>Average</span><strong>{rupees(shown.length ? total / shown.length : 0)}</strong></div>
          <div><span>Top category</span><strong>{top ? `${LOOK[top[0]][0]} ${top[0]}` : "None"}</strong></div>
        </div>
      </header>

      <form onSubmit={submit}>
        <input name="title" placeholder="Title" aria-label="Title" value={form.title} onChange={change} required />
        <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" aria-label="Amount" value={form.amount} onChange={change} required />
        <select name="category" aria-label="Category" value={form.category} onChange={change}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="date" type="date" aria-label="Date" value={form.date} onChange={change} required />
        <button>{editId ? "Update expense" : "Add expense"}</button>
        {editId && <button type="button" className="plain" onClick={reset}>Cancel</button>}
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      <div className="filters">
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {["All", ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="month" aria-label="Filter by month" value={month} onChange={(e) => setMonth(e.target.value)} />
      </div>

      {total > 0 && (
        <section className="chart">
          <div className="donut" style={{ background: `conic-gradient(${slices.join(", ")})` }} aria-hidden="true" />
          <div className="legend">
            {byCategory.map(([c, sum]) => (
              <div key={c}>
                <i style={{ background: LOOK[c][1] }} />
                <span>{c} ({Math.round((sum / total) * 100)}%)</span>
                <b>{rupees(sum)}</b>
              </div>
            ))}
          </div>
        </section>
      )}

      <ul>
        {shown.map((x) => (
          <li key={x._id} style={{ "--c": LOOK[x.category][1] }}>
            <span className="icon" aria-hidden="true">{LOOK[x.category][0]}</span>
            <div className="info"><strong>{x.title}</strong><small>{x.category}, {x.date}</small></div>
            <b>{rupees(x.amount)}</b>
            <button className="plain" onClick={() => edit(x)}>Edit</button>
            <button className="danger" onClick={() => remove(x)}>Delete</button>
          </li>
        ))}
      </ul>
      {!shown.length && <p>No expenses to show.</p>}
    </main>
  );
}