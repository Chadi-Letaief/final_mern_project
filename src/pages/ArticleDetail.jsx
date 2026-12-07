import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    api.get(`/articles/${id}`).then((res) => setArticle(res.data)).catch(() => {});
  }, [id]);

  // Defi 1 : Lire user avec useSelector((state) => state.auth.user) pour n'afficher Supprimer que si connecte
  const handleDelete = async () => {
    await api.delete(`/articles/${id}`);
    navigate('/articles');
  };

  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu
      });
      setSynthese(res.data); // { points: [string, string, string], tempsLecture: number }
    } finally {
      setLoadingAI(false);
    }
  };

  if (!article) return <p style={{ padding: '30px' }}>Chargement...</p>;

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="badge">{article.categorie}</span>
        <button onClick={handleDelete} style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          Supprimer (JWT)
        </button>
      </div>
      <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>Par <strong>{article.auteur}</strong></p>
      <p style={{ lineHeight: 1.7 }}>{article.contenu}</p>
      <button type="button" onClick={handleResumer} disabled={loadingAI}>
        {loadingAI ? 'Analyzing...' : 'Summarize in 3 Key Points'}
      </button>
      {synthese && (
        <ul>{synthese.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
      )}
      <div style={{ marginTop: '24px' }}><Link to="/articles">&larr; Retour au catalogue</Link></div>
    </article>
  );
}
