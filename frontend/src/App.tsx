import { useState } from 'react';
import { api } from './api';
import type { Car, CarFormData } from './types';
import './App.css';

const EMPTY_FORM: CarFormData = { brand: '', license: '', availability: false };

function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [findId, setFindId] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CarFormData>(EMPTY_FORM);
  const [status, setStatus] = useState<{ message: string; ok: boolean } | null>(null);

  function showStatus(message: string, ok = true) {
    setStatus({ message, ok });
    setTimeout(() => setStatus(null), 4000);
  }

  function loadIntoForm(car: Car) {
    setEditingId(car.id);
    setForm({ brand: car.brand, license: car.license, availability: car.availability });
    setStatus(null);
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleGetAll() {
    try {
      const data = await api.getAll();
      setCars(data);
      setSelectedCar(null);
      showStatus(`Fetched ${data.length} car(s).`);
    } catch (e) {
      showStatus(String(e), false);
    }
  }

  async function handleFindById() {
    if (!findId.trim()) return;
    try {
      const car = await api.getById(findId.trim());
      setSelectedCar(car);
      showStatus('Car found.');
    } catch (e) {
      setSelectedCar(null);
      showStatus(String(e), false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editingId) {
        const updated = await api.update(editingId, form);
        setCars((prev) => prev.map((c) => (c.id === editingId ? updated : c)));
        showStatus(`Car "${updated.brand}" updated.`);
      } else {
        const created = await api.create(form);
        setCars((prev) => [...prev, created]);
        showStatus(`Car "${created.brand}" created.`);
      }
      resetForm();
    } catch (e) {
      showStatus(String(e), false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(id);
      setCars((prev) => prev.filter((c) => c.id !== id));
      if (selectedCar?.id === id) setSelectedCar(null);
      if (editingId === id) resetForm();
      showStatus('Car deleted.');
    } catch (e) {
      showStatus(String(e), false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Car Manager</h1>
        <p className="subtitle">
          Connected to <code>GET /api/car</code>
        </p>
      </header>

      {status && (
        <div className={`status-bar ${status.ok ? 'ok' : 'err'}`}>
          {status.message}
        </div>
      )}

      <div className="layout">
        {/* ── Left column ── */}
        <aside className="panel">
          {/* Create / Update form */}
          <section>
            <h2>{editingId ? 'Edit Car' : 'Create Car'}</h2>
            {editingId && (
              <p className="editing-id">
                Editing: <code>{editingId}</code>
              </p>
            )}
            <form onSubmit={handleSubmit} className="car-form">
              <label>
                Brand
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="e.g. Toyota"
                  required
                />
              </label>
              <label>
                License
                <input
                  type="text"
                  value={form.license}
                  onChange={(e) => setForm({ ...form, license: e.target.value })}
                  placeholder="e.g. AB-12345"
                  required
                />
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.checked })}
                />
                Available
              </label>
              <div className="form-actions">
                <button type="submit" className="btn primary">
                  {editingId ? 'Update' : 'Create'}
                </button>
                {editingId && (
                  <button type="button" className="btn secondary" onClick={resetForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Find by ID */}
          <section>
            <h2>Find by ID</h2>
            <div className="find-row">
              <input
                type="text"
                value={findId}
                onChange={(e) => setFindId(e.target.value)}
                placeholder="Paste a GUID…"
              />
              <button className="btn primary" onClick={handleFindById}>
                Find
              </button>
            </div>
            {selectedCar && (
              <div className="car-card">
                <div>
                  <span>Brand</span>
                  {selectedCar.brand}
                </div>
                <div>
                  <span>License</span>
                  {selectedCar.license}
                </div>
                <div>
                  <span>Available</span>
                  {selectedCar.availability ? 'Yes' : 'No'}
                </div>
                <div className="car-card-id">
                  <span>ID</span>
                  <code>{selectedCar.id}</code>
                </div>
                <div className="card-actions">
                  <button className="btn secondary" onClick={() => loadIntoForm(selectedCar)}>
                    Edit
                  </button>
                  <button className="btn danger" onClick={() => handleDelete(selectedCar.id)}>
                    Delete
                  </button>
                </div>
              </div>
            )}
          </section>
        </aside>

        {/* ── Right column: all cars table ── */}
        <main className="panel">
          <div className="list-header">
            <h2>All Cars</h2>
            <button className="btn primary" onClick={handleGetAll}>
              Fetch All
            </button>
          </div>

          {cars.length === 0 ? (
            <p className="empty">No cars loaded. Click "Fetch All" to load.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>License</th>
                  <th>Available</th>
                  <th>ID</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car.id} className={editingId === car.id ? 'editing-row' : ''}>
                    <td>{car.brand}</td>
                    <td>{car.license}</td>
                    <td className={car.availability ? 'avail' : 'unavail'}>
                      {car.availability ? 'Yes' : 'No'}
                    </td>
                    <td>
                      <code className="small-id">{car.id}</code>
                    </td>
                    <td className="row-actions">
                      <button className="btn secondary small" onClick={() => loadIntoForm(car)}>
                        Edit
                      </button>
                      <button className="btn danger small" onClick={() => handleDelete(car.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
