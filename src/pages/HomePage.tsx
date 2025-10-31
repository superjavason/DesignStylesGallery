import { Link } from 'react-router-dom';
import { designStyles } from '../data/styles';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <h1>35 Design Styles Gallery</h1>
        <p>探索 35 种独特的设计风格 - 点击查看完整 Dashboard 示例</p>
      </header>
      
      <div className="styles-grid">
        {designStyles.map((style) => (
          <Link
            key={style.id}
            to={`/style/${style.id}`}
            className="style-card"
            style={{
              background: style.backgroundColor,
              borderColor: style.primaryColor,
            }}
          >
            <div className="style-card-content">
              <div 
                className="style-number"
                style={{ color: style.primaryColor }}
              >
                {String(style.id).padStart(2, '0')}
              </div>
              <h3 
                className="style-name"
                style={{ color: style.textColor }}
              >
                {style.name}
              </h3>
              <h4 
                className="style-english"
                style={{ color: style.accentColor }}
              >
                {style.englishName}
              </h4>
              <p 
                className="style-description"
                style={{ color: style.textColor }}
              >
                {style.description}
              </p>
            </div>
            <div 
              className="style-card-overlay"
              style={{
                background: `linear-gradient(135deg, ${style.primaryColor}88, ${style.secondaryColor}88)`,
              }}
            >
              <span>查看详情</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

