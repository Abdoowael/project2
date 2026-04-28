import { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { AuthContext } from '../context/AuthContext';
import { PlayersContext } from '../context/PlayersContext';
import '../assets/css/profile.css';

const PlayerDetails = () => {
    const { user } = useContext(AuthContext);
    const { players, deletePlayer } = useContext(PlayersContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const player = players.find(p => p.id === parseInt(id));

    const handleDelete = () => {
        if (window.confirm(`هل أنت متأكد من مسح اللاعب ${player.name}؟`)) {
            deletePlayer(player.id);
            navigate('/players');
        }
    };

    if (!player) {
        return (
            <Layout>
                <div style={{textAlign: 'center', padding: '100px'}}>
                    <h2>اللاعب غير موجود</h2>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className="hero" style={{ height: '400px', background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/tyt.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <div className="hero-content">
                    <h1 style={{fontSize: '5rem', marginBottom: '10px', color: '#fff'}}>أبطال</h1>
                    <p style={{fontSize: '1.5rem', color: '#fff'}}>اكتشف موهبتك بنفسك للوصول إلى الاحتراف</p>
                </div>
            </section>

            <main className="player-profile">
                <h2 className="section-title">البطل</h2>
                <h3 className="player-name">{player.name}</h3>

                <div className="profile-container">
                    <div className="player-info">
                        <div className="info-row">
                            <span className="label">سنة الميلاد</span>
                            <span className="value">{player.year}</span>
                        </div>
                        <div className="info-row">
                            <span className="label">المركز</span>
                            <span className="value">{player.position}</span>
                        </div>
                        <div className="info-row">
                            <span className="label">الطول</span>
                            <span className="value">{player.height ? `${player.height} سم` : '175 سم'}</span>
                        </div>
                        <div className="info-row">
                            <span className="label">الوزن</span>
                            <span className="value">{player.weight || '70 كجم'}</span>
                        </div>
                        <div className="about-player">
                            <h3>عن اللاعب</h3>
                            <p>{player.description}</p>
                        </div>

                        {user.role === 'admin' && (
                            <div style={{marginTop: '20px', textAlign: 'center'}}>
                                <button 
                                    onClick={handleDelete}
                                    style={{
                                        background: '#d63031', color: 'white', border: 'none', 
                                        padding: '10px 30px', borderRadius: '5px', cursor: 'pointer',
                                        fontSize: '16px', fontWeight: 'bold'
                                    }}
                                >
                                    حذف اللاعب
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="player-image">
                        <img src={player.image} alt="صورة اللاعب" />
                    </div>
                </div>

                {player.youtube && (
                    <div className="video-gallery" style={{display: 'block'}}>
                        <h2 style={{color: '#2ecc71', marginBottom: '20px', textAlign: 'right'}}>فيديو مهارات اللاعب</h2>
                        <div className="video-placeholder" style={{padding: '0', background: 'transparent', aspectRatio: 'auto'}}>
                            <iframe 
                                src={player.youtube} 
                                title="YouTube video player" 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                                style={{width: '100%', height: '100%', minHeight: '500px', borderRadius: '15px'}}
                            >
                            </iframe>
                        </div>
                    </div>
                )}
            </main>
        </Layout>
    );
};

export default PlayerDetails;
