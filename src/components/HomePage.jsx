import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="home-container">
        <img src="./images/iteration-1-images/logo.svg" alt="Teknolojik Yemekler logo" />
        <h1 className="landing-text">KOD ACIKTIRIR Pizza, DOYURUR</h1>

        <Link to="/order">ACIKTIM</Link>
      </div>
    </div>
  );
};

export default HomePage;
