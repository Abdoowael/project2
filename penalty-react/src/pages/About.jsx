import Layout from '../components/Layout';
import '../assets/css/style3.css'; // Adjust if this CSS causes conflicts

const About = () => {
    return (
        <Layout>
            <div className="about-container" style={{padding: '100px 20px', minHeight: '80vh', textAlign: 'center'}}>
                <h1>من نحن</h1>
                <p style={{fontSize: '20px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8'}}>
                    منصة Penalty هي المنصة الأولى لاكتشاف المواهب الكروية في الوطن العربي.
                    نحن نهدف إلى توفير فرصة لكل لاعب موهوب لإبراز مهاراته والوصول إلى أندية الاحتراف بسهولة وشفافية.
                </p>
                <div style={{marginTop: '40px'}}>
                    <img src="/logoee.png" alt="Penalty Logo" style={{maxWidth: '300px'}} />
                </div>
            </div>
        </Layout>
    );
};

export default About;
