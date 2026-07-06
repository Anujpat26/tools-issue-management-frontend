'use client';

import { useEffect, useState } from 'react';
import Nav, { useAuthGuard } from '@/components/Nav';
import { api, getImageUrl } from '@/lib/api';

const CATEGORIES = [
  'Screwdriver',
  'Wrench',
  'Plier',
  'Hammer',
  'Drill',
  'Saw',
  'Other',
];

export default function AdminPage() {
  useAuthGuard('ADMIN');
  const [tools, setTools] = useState([]);
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({
    name: '',
    category: 'Screwdriver',
    inventoryNumber: '',
    quantity: '1',
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('tools');

  const loadData = async () => {
    try {
      const [toolsData, issuesData] = await Promise.all([
        api.getTools(),
        api.getIssues(),
      ]);
      setTools(toolsData);
      setIssues(issuesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddTool = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('category', form.category);
      formData.append('inventoryNumber', form.inventoryNumber);
      formData.append('quantity', form.quantity);
      if (image) formData.append('image', image);

      await api.addTool(formData);
      setSuccess('Tool added successfully');
      setForm({ name: '', category: 'Screwdriver', inventoryNumber: '', quantity: '1' });
      setImage(null);
      await loadData();
      setTab('tools');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add tool');
    }
  };

  const formatLevel = (level) => level?.replace(/_/g, ' ') || '-';

  return (
    <>
      <Nav title="Admin Panel" />
      <div className="container">
        <div className="tabs">
          <a
            href="#"
            className={tab === 'tools' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setTab('tools'); }}
          >
            Tools Inventory
          </a>
          <a
            href="#"
            className={tab === 'add' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setTab('add'); }}
          >
            Add New Tool
          </a>
          <a
            href="#"
            className={tab === 'register' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setTab('register'); }}
          >
            Issue Register
          </a>
        </div>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        {tab === 'tools' && (
          <div className="card">
            <h2>Tools Inventory</h2>
            {loading ? (
              <p>Loading...</p>
            ) : tools.length === 0 ? (
              <p>No tools in inventory. Add a tool to get started.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Tool Name</th>
                    <th>Category</th>
                    <th>Inventory #</th>
                    <th>Available Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool) => (
                    <tr key={tool.id}>
                      <td>
                        {tool.image ? (
                          <img
                            src={getImageUrl(tool.image)}
                            alt={tool.name}
                            className="tool-img"
                          />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>{tool.name}</td>
                      <td>{tool.category}</td>
                      <td>{tool.inventoryNumber}</td>
                      <td>{tool.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'add' && (
          <div className="card">
            <h2>Add New Tool</h2>
            <form onSubmit={handleAddTool}>
              <div className="form-group">
                <label>Tool Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tool Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Inventory Number</label>
                <input
                  value={form.inventoryNumber}
                  onChange={(e) =>
                    setForm({ ...form, inventoryNumber: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Available Quantity</label>
                <input
                  type="number"
                  min={0}
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Image of Tool</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files?.[0] || null)}
                />
              </div>
              <button type="submit">Add Tool</button>
            </form>
          </div>
        )}

        {tab === 'register' && (
          <div className="card">
            <h2>Issue Register</h2>
            {loading ? (
              <p>Loading...</p>
            ) : issues.length === 0 ? (
              <p>No issue records yet.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Mechanic</th>
                    <th>Level</th>
                    <th>Tool</th>
                    <th>Category</th>
                    <th>Inventory #</th>
                    <th>Qty</th>
                    <th>Status</th>
                    <th>Issued At</th>
                    <th>Returned At</th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map((issue) => (
                    <tr key={issue.id}>
                      <td>{issue.mechanic.name}</td>
                      <td>{formatLevel(issue.mechanic.level)}</td>
                      <td>{issue.tool.name}</td>
                      <td>{issue.tool.category}</td>
                      <td>{issue.tool.inventoryNumber}</td>
                      <td>{issue.quantity}</td>
                      <td>
                        <span
                          className={`badge badge-${issue.status.toLowerCase()}`}
                        >
                          {issue.status}
                        </span>
                      </td>
                      <td>{new Date(issue.issuedAt).toLocaleString()}</td>
                      <td>
                        {issue.returnedAt
                          ? new Date(issue.returnedAt).toLocaleString()
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  );
}
