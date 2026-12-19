
import { useState, useEffect } from 'react';
import './App.css';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const API_URL = 'http://localhost:5000/api/expenses';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
    
  );
  useEffect(() => {
  fetchExpenses();
}, []);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Fetch expenses from MongoDB when the dashboard opens
  useEffect(() => {
    fetchExpenses();
  }, []);

  async function fetchExpenses() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch expenses.');
      }

      const data = await response.json();
      setExpenses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

   const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const categoryData = ['Food', 'Travel', 'Shopping', 'Bills', 'Other']
    .map((name) => ({
      name,
      value: expenses
        .filter((expense) => expense.category === name)
        .reduce((total, expense) => total + Number(expense.amount), 0)
    }))
    .filter((item) => item.value > 0);

  const COLORS = ['#7255d8', '#38bdf8', '#f59e0b', '#10b981', '#f472b6'];

  // Add a new expense to MongoDB

async function handleSubmit(e) {
  e.preventDefault();

  if (
    !title.trim() ||
    !amount ||
    !Number.isFinite(Number(amount)) ||
    Number(amount) <= 0 ||
    !date
  ) {
    setError('Please enter valid expense details.');
    return;
  }

  setSaving(true);
  setError('');

  try {
    const isEditing = editingId !== null;

    const response = await fetch(
      isEditing ? `${API_URL}/${editingId}` : API_URL,
      {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: title.trim(),
          amount: Number(amount),
          category,
          date
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Operation failed.');
    }

    if (isEditing) {
      setExpenses((previous) =>
        previous.map((expense) =>
          expense._id === editingId ? data : expense
        )
      );
    } else {
      setExpenses((previous) => [data, ...previous]);
    }

    setTitle('');
    setAmount('');
    setCategory('Food');
    setDate(new Date().toISOString().slice(0, 10));
    setEditingId(null);
    setError('');
  } catch (err) {
    setError(err.message);
  } finally {
    setSaving(false);
  }
}
function editExpense(expense) {
  setEditingId(expense._id);
  setTitle(expense.title);
  setAmount(String(expense.amount));
  setCategory(expense.category);
  setDate(expense.date.slice(0, 10));
  setError('');
}

function cancelEdit() {
  setEditingId(null);
  setTitle('');
  setAmount('');
  setCategory('Food');
  setDate(new Date().toISOString().slice(0, 10));
  setError('');
}

  // Delete an expense from MongoDB
  async function deleteExpense(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete expense.');
      }

      setExpenses((previous) =>
        previous.filter((expense) => expense._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>ExpenseEase</h2>
        <p className="sidebar-label">MENU</p>
        <div className="nav-item active">▦ Dashboard</div>
        <div className="nav-item">↗ Transactions</div>
        <div className="nav-item">▤ Reports</div>
        <div className="sidebar-footer">Personal Finance Tracker</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Track and manage your daily expenses.</p>
          </div>
          <div className="profile">M</div>
        </header>

        <section className="summary-grid">
          <div className="summary-card">
            <p>Total Expenses</p>
            <h2>₹{totalExpenses.toFixed(2)}</h2>
            <span>All recorded expenses</span>
          </div>

          <div className="summary-card">
            <p>Total Transactions</p>
            <h2>{expenses.length}</h2>
            <span>Recorded transactions</span>
          </div>

          <div className="summary-card">
            <p>Average Expense</p>
            <h2>
              ₹{expenses.length
                ? (totalExpenses / expenses.length).toFixed(2)
                : '0.00'}
            </h2>
            <span>Per transaction</span>
          </div>
        </section>
<section className="panel chart-panel">
  <h2>Spending by Category</h2>
  <p className="panel-description">
    See where your money is going.
  </p>

  {categoryData.length === 0 ? (
    <p>No spending data available yet.</p>
  ) : (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {categoryData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${value}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )}
</section>
        <section className="content-grid">
          <div className="panel">
            <h2>{editingId ? 'Edit Expense' : 'Add New Expense'}</h2>
            <p className="panel-description">
              Enter your expense details below.
            </p>

            <form onSubmit={handleSubmit}>
              <label>Expense Title</label>
              <input
                type="text"
                placeholder="e.g. Lunch"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Other</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              {error && <p className="error">{error}</p>}

              <button type="submit" disabled={saving}>
  {saving ? 'Saving...' : editingId ? 'Update Expense' : '+ Add Expense'}
</button>

{editingId && (
  <button type="button" onClick={cancelEdit}>
    Cancel Edit
  </button>
)}
            </form>
          </div>

          <div className="panel transactions-panel">
            <h2>Recent Transactions</h2>
            <p className="panel-description">
              Your recorded expenses.
            </p>

            {loading ? (
              <p>Loading expenses...</p>
            ) : expenses.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">₹</div>
                <h3>No expenses yet</h3>
                <p>Add your first expense to get started.</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Date</th> 
                      <th>Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((expense) => (
                      <tr key={expense._id}>
                        <td>{expense.title}</td>
                        <td>
                          <span className="category-badge">
                            {expense.category}
                          </span>
                        </td>
                        <td>
                          {new Date(expense.date).toLocaleDateString('en-IN')}
                        </td>
                        <td className="amount">
                          ₹{Number(expense.amount).toFixed(2)}
                        </td>
                        <td>
  <button
    type="button"
    onClick={() => editExpense(expense)}
  >
    Edit
  </button>

  <button
    type="button"
    className="delete-button"
    onClick={() => deleteExpense(expense._id)}
  >
    Delete
  </button>
</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
