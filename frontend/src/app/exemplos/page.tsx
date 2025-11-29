'use client';

import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ExemplosPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // EXEMPLO 1: GET - Buscar todos os usuários com useEffect
  useEffect(() => {
    console.log('🔵 EXEMPLO 1: GET /users - Buscando todos os usuários');
    
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users');
        setUsers(response.data);
        console.log('✅ GET /users - Usuários carregados:', response.data);
      } catch (error) {
        console.error('❌ Erro ao buscar usuários:', error);
      }
    };

    fetchUsers();
  }, []);

  // EXEMPLO 2: GET BY ID - Buscar usuário específico usando params
  useEffect(() => {
    if (users.length > 0) {
      console.log('🔵 EXEMPLO 2: GET /users/:id - Buscando usuário por ID');
      
      const fetchUserById = async () => {
        try {
          const userId = users[0].id;
          console.log(`Params: id = ${userId}`);
          
          const response = await api.get(`/users/${userId}`);
          setSelectedUser(response.data);
          console.log(`✅ GET /users/${userId} - Usuário encontrado:`, response.data);
        } catch (error) {
          console.error('❌ Erro ao buscar usuário por ID:', error);
        }
      };

      fetchUserById();
    }
  }, [users]);

  // EXEMPLO 3: POST - Criar novo usuário com body
  const handleCreate = () => {
    console.log('🔵 EXEMPLO 3: POST /users - Criando novo usuário');
    
    const createUser = async () => {
      try {
        const body = {
          nome: 'Novo Usuário',
          idade: 25
        };
        
        console.log('Body enviado:', body);
        const response = await api.post('/users', body);
        console.log('✅ POST /users - Usuário criado:', response.data);
        
        setUsers([...users, response.data]);
      } catch (error) {
        console.error('❌ Erro ao criar usuário:', error);
      }
    };

    createUser();
  };

  // EXEMPLO 4: PUT - Atualizar usuário existente com params e body
  const handleUpdate = (userId: number) => {
    console.log('🔵 EXEMPLO 4: PUT /users/:id - Atualizando usuário');
    
    const updateUser = async () => {
      try {
        const body = {
          nome: 'Nome Atualizado',
          idade: 30
        };
        
        console.log(`Params: id = ${userId}`);
        console.log('Body enviado:', body);
        
        const response = await api.put(`/users/${userId}`, body);
        console.log(`✅ PUT /users/${userId} - Usuário atualizado:`, response.data);
        
        setUsers(users.map(u => u.id === userId ? response.data : u));
      } catch (error) {
        console.error('❌ Erro ao atualizar usuário:', error);
      }
    };

    updateUser();
  };

  // EXEMPLO 5: DELETE - Deletar usuário usando params
  const handleDelete = (userId: number) => {
    console.log('🔵 EXEMPLO 5: DELETE /users/:id - Deletando usuário');
    
    const deleteUser = async () => {
      try {
        console.log(`Params: id = ${userId}`);
        
        await api.delete(`/users/${userId}`);
        console.log(`✅ DELETE /users/${userId} - Usuário deletado com sucesso`);
        
        setUsers(users.filter(u => u.id !== userId));
      } catch (error) {
        console.error('❌ Erro ao deletar usuário:', error);
      }
    };

    deleteUser();
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Exemplos de Métodos HTTP com useEffect</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2>📌 Instruções</h2>
        <p>Abra o console do navegador (F12) para ver os logs detalhados de cada requisição.</p>
      </div>

      <div style={{ marginBottom: '2rem', border: '1px solid #ddd', padding: '1rem' }}>
        <h3>🔵 EXEMPLO 1: GET /users (com useEffect)</h3>
        <p>Executado automaticamente ao carregar a página.</p>
        <pre style={{ background: '#f5f5f5', padding: '1rem' }}>
          {`const response = await api.get('/users');`}
        </pre>
      </div>

      <div style={{ marginBottom: '2rem', border: '1px solid #ddd', padding: '1rem' }}>
        <h3>🔵 EXEMPLO 2: GET /users/:id (com useEffect e params)</h3>
        <p>Executado automaticamente após carregar os usuários.</p>
        {selectedUser && (
          <div style={{ background: '#f0f0f0', padding: '1rem', marginTop: '1rem' }}>
            <strong>Usuário selecionado:</strong> {selectedUser.nome} - {selectedUser.idade} anos
            <pre style={{ background: '#f5f5f5', padding: '1rem', marginTop: '0.5rem' }}>
              {`const response = await api.get(\`/users/\${userId}\`);
// Params: id = ${selectedUser.id}`}
            </pre>
          </div>
        )}
      </div>

      <div style={{ marginBottom: '2rem', border: '1px solid #ddd', padding: '1rem' }}>
        <h3>🟢 EXEMPLO 3: POST /users (com body)</h3>
        <button onClick={handleCreate} style={{ padding: '0.5rem 1rem', background: '#28a745', color: 'white', border: 'none' }}>
          Criar Novo Usuário
        </button>
        <pre style={{ background: '#f5f5f5', padding: '1rem', marginTop: '1rem' }}>
          {`const body = { nome: 'Novo Usuário', idade: 25 };
const response = await api.post('/users', body);`}
        </pre>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>📋 Lista de Usuários</h3>
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              border: '1px solid #ccc',
              padding: '1rem',
              marginBottom: '0.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <strong>{user.nome}</strong> - {user.idade} anos (ID: {user.id})
            </div>
            <div>
              <button 
                onClick={() => handleUpdate(user.id)} 
                style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', background: '#ffc107', border: 'none' }}
                title="PUT /users/:id"
              >
                🟡 PUT - Atualizar
              </button>
              <button 
                onClick={() => handleDelete(user.id)}
                style={{ padding: '0.5rem 1rem', background: '#dc3545', color: 'white', border: 'none' }}
                title="DELETE /users/:id"
              >
                🔴 DELETE - Deletar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: '#f9f9f9', padding: '1.5rem', marginTop: '2rem' }}>
        <h3>📚 Resumo das Requisições</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>GET /users</strong>: <code>api.get('/users')</code></li>
          <li><strong>GET /users/:id</strong>: <code>api.get(`/users/$&#123;id&#125;`)</code> - Params: id</li>
          <li><strong>POST /users</strong>: <code>api.post('/users', body)</code> - Body: &#123;nome, idade&#125;</li>
          <li><strong>PUT /users/:id</strong>: <code>api.put(`/users/$&#123;id&#125;`, body)</code> - Params: id + Body: &#123;nome, idade&#125;</li>
          <li><strong>DELETE /users/:id</strong>: <code>api.delete(`/users/$&#123;id&#125;`)</code> - Params: id</li>
        </ul>
      </div>
    </main>
  );
}
