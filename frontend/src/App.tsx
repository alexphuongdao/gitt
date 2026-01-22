import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  role: string;
  createdAt?: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newUserName, setNewUserName] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) {
      setError('Name cannot be empty');
      return;
    }

    try {
      const response = await axios.post('/api/users', { name: newUserName });
      setUsers([...users, response.data]);
      setNewUserName('');
      setError(null);
    } catch (err) {
      setError('Failed to add user');
      console.error('Failed to add user:', err);
    }
  };

  return (
    <div className="App">
      <h1>Users Dashboard</h1>
      {error && <div className="error">{error}</div>}
      {loading && <p>Loading...</p>}
      
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
          placeholder="Enter user name"
        />
        <button type="submit">Add User</button>
      </form>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} ({user.role})</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
