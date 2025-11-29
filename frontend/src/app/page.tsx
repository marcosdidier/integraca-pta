'use client';

import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Home() {
  const [users, setUsers] = useState<any[]>([]);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // GET - Buscar todos os usuários
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
      console.log('GET /users - Usuários carregados:', response.data);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    }
  };

  // POST - Criar usuário
  const handleCreate = async () => {
    try {
      const body = {
        nome: nome,
        idade: parseInt(idade)
      };
      
      console.log('POST /users - Body enviado:', body);
      const response = await api.post('/users', body);
      console.log('POST /users - Resposta:', response.data);
      
      setNome('');
      setIdade('');
      loadUsers();
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
    }
  };

  // PUT - Atualizar usuário
  const handleUpdate = async () => {
    if (!editingId) return;
    
    try {
      const body = {
        nome: nome,
        idade: parseInt(idade)
      };
      
      console.log(`PUT /users/${editingId} - Body enviado:`, body);
      const response = await api.put(`/users/${editingId}`, body);
      console.log(`PUT /users/${editingId} - Resposta:`, response.data);
      
      setNome('');
      setIdade('');
      setEditingId(null);
      loadUsers();
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      await handleUpdate();
    } else {
      await handleCreate();
    }
  };

  const handleEdit = (user: any) => {
    setNome(user.nome);
    setIdade(user.idade.toString());
    setEditingId(user.id);
  };

  // DELETE - Deletar usuário usando params
  const handleDelete = async (id: number) => {
    try {
      console.log(`DELETE /users/${id} - Deletando usuário com ID: ${id}`);
      await api.delete(`/users/${id}`);
      console.log(`DELETE /users/${id} - Usuário deletado com sucesso`);
      loadUsers();
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
    }
  };

  // GET BY ID - Buscar usuário específico usando params
  const handleGetById = async (id: number) => {
    try {
      console.log(`GET /users/${id} - Buscando usuário com ID: ${id}`);
      const response = await api.get(`/users/${id}`);
      console.log(`GET /users/${id} - Resposta:`, response.data);
      alert(`Usuário encontrado: ${response.data.nome}, ${response.data.idade} anos`);
    } catch (error) {
      console.error('Erro ao buscar usuário por ID:', error);
    }
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Gerenciamento de Usuários</h1>
      
      <div style={{ background: '#f0f0f0', padding: '1rem', marginBottom: '2rem' }}>
        <h3>📌 Métodos HTTP Implementados:</h3>
        <ul>
          <li><strong>GET /users</strong> - Lista todos (useEffect automático)</li>
          <li><strong>GET /users/:id</strong> - Busca por ID (botão "Ver Detalhes")</li>
          <li><strong>POST /users</strong> - Cria usuário (com body: nome, idade)</li>
          <li><strong>PUT /users/:id</strong> - Atualiza usuário (com params e body)</li>
          <li><strong>DELETE /users/:id</strong> - Deleta usuário (com params)</li>
        </ul>
      </div>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', border: '2px solid #007bff', padding: '1rem' }}>
        <h3>{editingId ? '✏️ Atualizar Usuário (PUT)' : '➕ Criar Usuário (POST)'}</h3>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={{ marginRight: '1rem', padding: '0.5rem' }}
          />
          <input
            type="number"
            placeholder="Idade"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            required
            style={{ marginRight: '1rem', padding: '0.5rem' }}
          />
          <button type="submit" style={{ padding: '0.5rem 1rem', background: '#28a745', color: 'white', border: 'none' }}>
            {editingId ? '✅ Atualizar (PUT)' : '✅ Criar (POST)'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setNome('');
                setIdade('');
              }}
              style={{ marginLeft: '0.5rem', padding: '0.5rem 1rem' }}
            >
              Cancelar
            </button>
          )}
        </div>
        {editingId && (
          <p style={{ margin: 0, color: '#007bff' }}>
            <strong>Params:</strong> id = {editingId} | 
            <strong> Body:</strong> {`{ nome: "${nome}", idade: ${idade || 0} }`}
          </p>
        )}
        {!editingId && nome && idade && (
          <p style={{ margin: 0, color: '#28a745' }}>
            <strong>Body que será enviado:</strong> {`{ nome: "${nome}", idade: ${parseInt(idade)} }`}
          </p>
        )}
      </form>

      <div>
        <h2>📋 Lista de Usuários (GET /users)</h2>
        {users.length === 0 ? (
          <p>Nenhum usuário cadastrado. Crie o primeiro!</p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              style={{
                border: '1px solid #ccc',
                padding: '1rem',
                marginBottom: '0.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#fff'
              }}
            >
              <div>
                <strong>{user.nome}</strong> -  {user.idade}anos
                <span style={{ color: '#666', fontSize: '0.9em' }}> (ID: {user.id})</span>
              </div>
              <div>
                <button 
                  onClick={() => handleGetById(user.id)} 
                  style={{ 
                    marginRight: '0.5rem', 
                    padding: '0.5rem 1rem',
                    background: '#17a2b8',
                    color: 'white',
                    border: 'none'
                  }}
                  title="GET /users/:id"
                >
                  🔍 Ver Detalhes
                </button>
                <button 
                  onClick={() => handleEdit(user)} 
                  style={{ 
                    marginRight: '0.5rem', 
                    padding: '0.5rem 1rem',
                    background: '#ffc107',
                    border: 'none'
                  }}
                  title="PUT /users/:id"
                >
                  ✏️ Editar
                </button>
                <button 
                  onClick={() => handleDelete(user.id)}
                  style={{ 
                    padding: '0.5rem 1rem',
                    background: '#dc3545',
                    color: 'white',
                    border: 'none'
                  }}
                  title="DELETE /users/:id"
                >
                  🗑️ Deletar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
