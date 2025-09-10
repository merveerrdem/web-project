import { useState, useEffect } from 'react';
import type { Post, User } from '../types';
import { fetchPosts, createPost, updatePost, deletePost, fetchUsers } from '../services/api';

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [formData, setFormData] = useState({
    userId: 1,
    title: '',
    body: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [postsData, usersData] = await Promise.all([fetchPosts(), fetchUsers()]);
      setPosts(postsData);
      setUsers(usersData);
    } catch {
      setError('Veriler yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : `Kullanıcı ${userId}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPost) {
        const updatedPost = await updatePost(editingPost.id, formData);
        setPosts(posts.map(post => post.id === editingPost.id ? updatedPost : post));
        setEditingPost(null);
      } else {
        const newPost = await createPost(formData);
        setPosts([...posts, { ...newPost, id: posts.length + 1 }]);
      }
      setFormData({ userId: 1, title: '', body: '' });
      setShowForm(false);
    } catch {
      setError('İşlem sırasında hata oluştu');
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({
      userId: post.userId,
      title: post.title,
      body: post.body || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bu postu silmek istediğinizden emin misiniz?')) {
      try {
        await deletePost(id);
        setPosts(posts.filter(post => post.id !== id));
      } catch {
        setError('Post silinirken hata oluştu');
      }
    }
  };

  if (loading) return <div style={{ padding: 16 }}>Yükleniyor...</div>;
  if (error) return <div style={{ padding: 16, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2>Postlar</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showForm ? 'İptal' : 'Yeni Post'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ 
          marginBottom: 20, 
          padding: 16, 
          border: '1px solid #ddd', 
          borderRadius: '4px',
          backgroundColor: '#f9f9f9'
        }}>
          <h3>{editingPost ? 'Post Düzenle' : 'Yeni Post'}</h3>
          <div style={{ marginBottom: 10 }}>
            <select
              value={formData.userId}
              onChange={(e) => setFormData({...formData, userId: parseInt(e.target.value)})}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
            >
              {users.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name} (ID: {user.id})
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Post Başlığı"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
            />
            <textarea
              placeholder="Post İçeriği"
              value={formData.body}
              onChange={(e) => setFormData({...formData, body: e.target.value})}
              rows={4}
              style={{ width: '100%', padding: '8px', marginBottom: '8px', resize: 'vertical' }}
            />
          </div>
          <button type="submit" style={{
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '8px'
          }}>
            {editingPost ? 'Güncelle' : 'Ekle'}
          </button>
        </form>
      )}

      <div style={{ display: 'grid', gap: '16px' }}>
        {posts.map(post => (
          <div key={post.id} style={{
            padding: 16,
            border: '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{post.title}</h3>
                <p style={{ margin: '4px 0', color: '#666' }}>
                  <strong>Yazar:</strong> {getUserName(post.userId)} (ID: {post.userId})
                </p>
                {post.body && (
                  <p style={{ margin: '8px 0', color: '#555', lineHeight: '1.5' }}>
                    {post.body}
                  </p>
                )}
                <p style={{ margin: '4px 0', color: '#999', fontSize: '14px' }}>
                  <strong>Post ID:</strong> {post.id}
                </p>
              </div>
              <div>
                <button
                  onClick={() => handleEdit(post)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#ffc107',
                    color: 'black',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginRight: '8px'
                  }}
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Sil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
