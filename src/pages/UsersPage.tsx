import { useState, useEffect } from 'react';
import type { User, Post } from '../types';
import { fetchUsers, createUser, updateUser, deleteUser, fetchPosts } from '../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersData, postsData] = await Promise.all([fetchUsers(), fetchPosts()]);
      setUsers(usersData);
      setPosts(postsData);
    } catch {
      setError('Veriler yüklenirken bir sorun oluştu');
    } finally {
      setLoading(false);
    }
  };

  const getUserPosts = (userId: number) => {
    return posts.filter(post => post.userId === userId);
  };

  const getUserPostsCount = (userId: number) => {
    return getUserPosts(userId).length;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        const updatedUser = await updateUser(editingUser.id, formData);
        setUsers(users.map(user => user.id === editingUser.id ? updatedUser : user));
        setEditingUser(null);
      } else {
        const newUser = await createUser(formData);
        setUsers([...users, { ...newUser, id: users.length + 1 }]);
      }
      setFormData({ name: '', username: '', email: '' });
      setShowForm(false);
    } catch {
      setError('İşlem sırasında bir hata oluştu');
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz?')) {
      try {
        await deleteUser(id);
        setUsers(users.filter(user => user.id !== id));
      } catch {
        setError('Kullanıcı silinirken bir hata oluştu');
      }
    }
  };

  if (loading) return (
    <div style={{ 
      padding: 40, 
      textAlign: 'center',
      fontSize: '1.2rem',
      color: '#6c5ce7'
    }}>
      <div style={{ 
        display: 'inline-block',
        width: '40px',
        height: '40px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #6c5ce7',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '20px'
      }}></div>
      <p>Kullanıcılar yükleniyor...</p>
    </div>
  );
  
  if (error) return (
    <div style={{ 
      padding: 40, 
      textAlign: 'center',
      color: '#e74c3c',
      backgroundColor: '#fdf2f2',
      margin: '20px',
      borderRadius: '10px',
      border: '1px solid #fecaca'
    }}>
      <h3>⚠️ Hata</h3>
      <p>{error}</p>
      <button 
        onClick={loadData}
        style={{
          padding: '10px 20px',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Tekrar Dene
      </button>
    </div>
  );

  return (
    <div style={{ 
      padding: '30px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 30,
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h2 style={{ 
            color: '#2d3436',
            margin: 0,
            fontSize: '2.5rem',
            fontWeight: 'bold'
          }}>
             Kullanıcı Yönetimi
          </h2>
          <p style={{ 
            color: '#636e72',
            margin: '10px 0 0 0',
            fontSize: '1.1rem'
          }}>
            Toplam {users.length} kullanıcı • {posts.length} blog yazısı
          </p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '15px 25px',
            backgroundColor: showForm ? '#e74c3c' : '#6c5ce7',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            boxShadow: '0 4px 15px rgba(108, 92, 231, 0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(108, 92, 231, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(108, 92, 231, 0.3)';
          }}
        >
          {showForm ? '❌ İptal' : '➕ Yeni Kullanıcı'}
        </button>
      </div>

      {showForm && (
        <div style={{ 
          marginBottom: 30, 
          padding: 25, 
          border: '2px solid #e9ecef', 
          borderRadius: '15px',
          backgroundColor: '#fff',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ 
            margin: '0 0 20px 0',
            color: '#2d3436',
            fontSize: '1.5rem'
          }}>
            {editingUser ? '✏️ Kullanıcı Düzenle' : '➕ Yeni Kullanıcı Ekle'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#2d3436'
                }}>
                  👤 Ad Soyad
                </label>
                <input
                  type="text"
                  placeholder="Örn: Merve Erdem"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '12px 15px', 
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#6c5ce7'}
                  onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                />
              </div>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#2d3436'
                }}>
                  🏷️ Kullanıcı Adı
                </label>
                <input
                  type="text"
                  placeholder="Örn: merveerdem"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '12px 15px', 
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#6c5ce7'}
                  onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                />
              </div>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#2d3436'
                }}>
                  📧 E-posta
                </label>
                <input
                  type="email"
                  placeholder="Örn: merve@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '12px 15px', 
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#6c5ce7'}
                  onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                />
              </div>
            </div>
            <button type="submit" style={{
              padding: '12px 25px',
              backgroundColor: '#00b894',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              boxShadow: '0 4px 15px rgba(0, 184, 148, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 184, 148, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 184, 148, 0.3)';
            }}
            >
              {editingUser ? '💾 Güncelle' : '➕ Ekle'}
            </button>
          </form>
        </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
        gap: '25px' 
      }}>
        {users.map(user => {
          const userPosts = getUserPosts(user.id);
          return (
            <div key={user.id} style={{
              padding: 25,
              border: '2px solid #e9ecef',
              borderRadius: '15px',
              backgroundColor: 'white',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              e.currentTarget.style.borderColor = '#6c5ce7';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              e.currentTarget.style.borderColor = '#e9ecef';
            }}
            >
              <div style={{ 
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #6c5ce7, #a29bfe)'
              }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    margin: '0 0 15px 0', 
                    color: '#2d3436',
                    fontSize: '1.3rem',
                    fontWeight: 'bold'
                  }}>
                    👤 {user.name}
                  </h3>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      margin: '8px 0', 
                      color: '#636e72',
                      fontSize: '0.95rem'
                    }}>
                      ️ <strong>Kullanıcı Adı:</strong> {user.username}
                    </p>
                    <p style={{ 
                      margin: '8px 0', 
                      color: '#636e72',
                      fontSize: '0.95rem',
                      wordBreak: 'break-word'
                    }}>
                       <strong>E-posta:</strong> {user.email}
                    </p>
                    <p style={{ 
                      margin: '8px 0', 
                      color: '#b2bec3', 
                      fontSize: '0.85rem',
                      backgroundColor: '#f8f9fa',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      display: 'inline-block'
                    }}>
                       <strong>User ID:</strong> {user.id}
                    </p>
                  </div>

                  {/* Kullanıcının Postları - İlişki Vurgusu */}
                  <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '2px solid #e9ecef',
                    marginBottom: '15px'
                  }}>
                    <h4 style={{ 
                      margin: '0 0 10px 0',
                      color: '#2d3436',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}>
                      📝 Blog Yazıları ({getUserPostsCount(user.id)})
                    </h4>
                    {userPosts.length > 0 ? (
                      <div>
                        {userPosts.slice(0, 3).map(post => (
                          <div key={post.id} style={{
                            backgroundColor: 'white',
                            padding: '8px 12px',
                            borderRadius: '6px',
                            marginBottom: '6px',
                            border: '1px solid #e9ecef'
                          }}>
                            <p style={{ 
                              margin: 0,
                              fontSize: '0.85rem',
                              color: '#2d3436',
                              fontWeight: '500'
                            }}>
                               {post.title.length > 40 ? `${post.title.substring(0, 40)}...` : post.title}
                            </p>
                            <p style={{ 
                              margin: '2px 0 0 0',
                              fontSize: '0.75rem',
                              color: '#6c5ce7'
                            }}>
                              🔗 Post ID: {post.id}
                            </p>
                          </div>
                        ))}
                        {userPosts.length > 3 && (
                          <p style={{ 
                            margin: '8px 0 0 0',
                            fontSize: '0.8rem',
                            color: '#636e72',
                            fontStyle: 'italic'
                          }}>
                            ... ve {userPosts.length - 3} yazı daha
                          </p>
                        )}
                      </div>
                    ) : (
                      <p style={{ 
                        margin: 0,
                        fontSize: '0.85rem',
                        color: '#636e72',
                        fontStyle: 'italic'
                      }}>
                        Henüz blog yazısı yok
                      </p>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                  <button
                    onClick={() => handleEdit(user)}
                    style={{
                      padding: '8px 12px',
                      backgroundColor: '#fdcb6e',
                      color: '#2d3436',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#e17055';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#fdcb6e';
                      e.currentTarget.style.color = '#2d3436';
                    }}
                  >
                    ✏️ Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    style={{
                      padding: '8px 12px',
                      backgroundColor: '#e17055',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#d63031';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#e17055';
                    }}
                  >
                    🗑️ Sil
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
