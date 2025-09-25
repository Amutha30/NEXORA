import React, { useState } from 'react';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import Modal from './Modal';
import GamesList from './GamesList';
import LearningVideosList from './LearningVideosList';
import { SAMPLE_LEADERBOARD, SAMPLE_TRACKING } from '../data';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ user, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);
  const [videosOpen, setVideosOpen] = useState(false); // NEW
  const navigate = useNavigate();

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div>
      <Topbar
        onToggleSidebar={() => setCollapsed(s => !s)}
        onProfileClick={() => setProfileOpen(true)}
      />
      <div className="dashboard">
        <Sidebar collapsed={collapsed} onGamesClick={() => setGamesOpen(true)} />
        <main className="main">
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <section style={{ flex: 1 }}>
              <h3>Student Leaderboard</h3>
              <div className="leaderboard">
                {SAMPLE_LEADERBOARD.map((p, i) => (
                  <div className="card" key={p.id}>
                    <div className="rank">#{i + 1} — {p.name}</div>
                    <div>Score: {p.score}</div>
                    <div>Eco-points: {p.ecopoints}</div>
                  </div>
                ))}
              </div>
            </section>

            <aside style={{ width: 340 }}>
              <h3>Activity Tracking</h3>
              <div className="card track">
                {SAMPLE_TRACKING.map(t => (
                  <div key={t.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div>{t.label}</div>
                      <div>{t.value}%</div>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: t.value + '%' }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="card" style={{ marginTop: 16 }}>
                <h4>Quick Actions</h4>
                <button className="btn" onClick={() => setVideosOpen(true)}>Learning videos</button>
                
                {/* Updated Start Quiz button */}
                <button
                  className="btn"
                  onClick={() => window.open('https://quiz-lhzs.vercel.app/', '_blank')}
                >
                  Start Quiz
                </button>

                <button
                  className="btn"
                  onClick={() => { onLogout(); navigate('/'); }}
                >
                  Logout
                </button>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Profile Modal */}
      <Modal open={profileOpen} onClose={() => setProfileOpen(false)}>
        <h3>{user.firstName} {user.lastName}</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Age:</strong> {user.age || '—'}</p>
        <p><strong>Institution:</strong> {user.institution || '—'}</p>
        <button className="btn" onClick={() => setProfileOpen(false)}>Close</button>
      </Modal>

      {/* Games Modal */}
      <Modal open={gamesOpen} onClose={() => setGamesOpen(false)}>
        <GamesList />
        <button className="btn" onClick={() => setGamesOpen(false)} style={{ marginTop: 16 }}>
          Close
        </button>
      </Modal>

      {/* Videos Modal */}
      <Modal open={videosOpen} onClose={() => setVideosOpen(false)}>
        <LearningVideosList />
        <button className="btn" onClick={() => setVideosOpen(false)} style={{ marginTop: 16 }}>
          Close
        </button>
      </Modal>
    </div>
  );
}
