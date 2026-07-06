'use client';

import { useEffect, useState } from 'react';
import Nav, { useAuthGuard } from '@/components/Nav';
import { api, getImageUrl } from '@/lib/api';
import { useStoredUser } from '@/hooks/useStoredUser';

export default function MechanicPage() {
  useAuthGuard('MECHANIC');
  const user = useStoredUser();
  const [tools, setTools] = useState([]);
  const [issues, setIssues] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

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

  const handleIssue = async (toolId) => {
    setError('');
    setSuccess('');
    const qty = quantities[toolId] || 1;
    try {
      await api.issueTool(toolId, qty);
      setSuccess('Tool issued successfully');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to issue tool');
    }
  };

  const handleReturn = async (issueId) => {
    setError('');
    setSuccess('');
    try {
      await api.returnTool(issueId);
      setSuccess('Tool returned successfully');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to return tool');
    }
  };

  const formatLevel = (level) => level?.replace(/_/g, ' ') || '-';

  return (
    <>
      <Nav title="Mechanic Panel" />
      <div className="container">
        {user && (
          <div className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {user.picture && (
              <img src={getImageUrl(user.picture)} alt="Profile" className="profile-img" />
            )}
            <div>
              <h2>{user.name}</h2>
              <p>Email: {user.email} | Mobile: {user.mobile}</p>
              <p>Level: {formatLevel(user.level)}</p>
            </div>
          </div>
        )}

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <div className="card">
          <h2>Available Tools Inventory</h2>
          {loading ? (
            <p>Loading...</p>
          ) : tools.length === 0 ? (
            <p>No tools available.</p>
          ) : (
            <div className="grid">
              {tools.map((tool) => (
                <div key={tool.id} className="tool-card">
                  {tool.image ? (
                    <img src={getImageUrl(tool.image)} alt={tool.name} />
                  ) : (
                    <div style={{ height: 120, background: '#ddd', marginBottom: 8 }} />
                  )}
                  <strong>{tool.name}</strong>
                  <p>Category: {tool.category}</p>
                  <p>Inventory #: {tool.inventoryNumber}</p>
                  <p>Available: {tool.quantity}</p>
                  {tool.quantity > 0 && (
                    <div className="actions">
                      <input
                        type="number"
                        min={1}
                        max={tool.quantity}
                        value={quantities[tool.id] || 1}
                        onChange={(e) =>
                          setQuantities({
                            ...quantities,
                            [tool.id]: parseInt(e.target.value, 10) || 1,
                          })
                        }
                      />
                      <button onClick={() => handleIssue(tool.id)}>Issue</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2>My Issued Tools</h2>
          {issues.filter((i) => i.status === 'ISSUED').length === 0 ? (
            <p>No tools currently issued.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Issued At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {issues
                  .filter((i) => i.status === 'ISSUED')
                  .map((issue) => (
                    <tr key={issue.id}>
                      <td>{issue.tool.name}</td>
                      <td>{issue.tool.category}</td>
                      <td>{issue.quantity}</td>
                      <td>{new Date(issue.issuedAt).toLocaleString()}</td>
                      <td>
                        <button className="btn-success" onClick={() => handleReturn(issue.id)}>
                          Return
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
