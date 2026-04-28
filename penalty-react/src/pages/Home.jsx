import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlayersContext } from '../context/PlayersContext';
import Layout from '../components/Layout';

const Home = () => {
    const { user } = useContext(AuthContext);
    const { players, deletePlayer } = useContext(PlayersContext);

    const handleDelete = (id, name) => {
        if (window.confirm(`هل أنت متأكد من مسح اللاعب ${name}؟`)) {
            deletePlayer(id);
        }
    };

    return (
        <Layout>
            <section className="hero">
                <div className="hero-content">
                    <h1>من هنا تبدأ فرصتك</h1>
                    <p>أكتشف موهبتك بنفسك للوصول إلى الاحتراف</p>
                    <div className="hero-btns">
                        <Link to="/players" className="btn-green" style={{ textDecoration: 'none' }}>أستعرض اللاعبين</Link>
                        {user.role === 'admin' && (
                            <button className="btn-white"><Link to="/register-opportunity" style={{textDecoration: 'none', color: 'black'}}>إضافة لاعب</Link></button>
                        )}
                    </div>
                </div>
            </section>

            <section className="players">
                <h2 className="section-title">أبرز اللاعبين</h2>
                <div className="players-grid">
                    {players.slice(0, 4).map(player => (
                        <div className="player-card" key={player.id}>
                            <img src={player.image} alt="Player" />
                            <h3>{player.name}</h3>
                            <p className="year">{player.year}</p>
                            <p className="pos">{player.position}</p>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button className="view-btn" style={{padding: 0, flex: 1}}>
                                    <Link to={`/player/${player.id}`} style={{color: 'white', textDecoration: 'none', display: 'block', padding: '10px'}}>عرض</Link>
                                </button>
                                {user.role === 'admin' && (
                                    <button 
                                        onClick={() => handleDelete(player.id, player.name)}
                                        className="view-btn" 
                                        style={{ flex: 1, padding: '10px', background: '#d63031', cursor: 'pointer', border: 'none', color: 'white', borderRadius: '5px' }}
                                    >
                                        حذف
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <Link to="/players" className="show-all" style={{textDecoration: 'none', display: 'inline-block', marginTop: '20px'}}>عرض كل اللاعبين</Link>
            </section>

            {user.role === 'admin' && (
                <section className="cta">
                    <div className="cta-overlay">
                        <h2>لديك الصلاحية لإضافة لاعبين جدد للمنصة</h2>
                        <button className="cta-btn"><Link to="/register-opportunity" style={{color: 'white', textDecoration: 'none'}}>إضافة لاعب جديد</Link></button>
                    </div>
                </section>
            )}
        </Layout>
    );
};

export default Home;
