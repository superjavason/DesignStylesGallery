import { useParams } from 'react-router-dom';
import { designStyles } from '../data/styles';
import DashboardLayout from '../components/DashboardLayout';

// 导入所有样式
import '../styles/neumorphism.css';
import '../styles/glassmorphism.css';
import '../styles/skeuomorphism.css';
import '../styles/flat-design.css';
import '../styles/material-design.css';
import '../styles/brutalism.css';
import '../styles/hyper-minimalism.css';
import '../styles/retro-vaporwave.css';
import '../styles/cyberpunk.css';
import '../styles/claymorphism.css';
import '../styles/neo-brutalism.css';
import '../styles/organic-minimalism.css';
import '../styles/techno-futurism.css';
import '../styles/paper-cut.css';
import '../styles/vintage-print.css';
import '../styles/dark-elegance.css';
import '../styles/soft-pastel.css';
import '../styles/isometric.css';
import '../styles/monochrome.css';
import '../styles/material-tactile.css';
import '../styles/eco-natural.css';
import '../styles/kawaii-pop.css';
import '../styles/retro-pixel.css';
import '../styles/high-contrast.css';
import '../styles/bauhaus.css';
import '../styles/art-deco.css';
import '../styles/pop-art.css';
import '../styles/swiss-style.css';
import '../styles/art-nouveau.css';
import '../styles/psychedelic.css';
import '../styles/steampunk.css';
import '../styles/kitsch.css';
import '../styles/japandi.css';
import '../styles/bohemian.css';
import '../styles/goth.css';

export default function StylePage() {
  const { id } = useParams<{ id: string }>();
  const style = designStyles.find(s => s.id === Number(id));

  if (!style) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Style not found</h1>
        <a href="/">返回主页</a>
      </div>
    );
  }

  // 将英文名称转换为 CSS 类名
  const styleClass = style.englishName.toLowerCase().replace(/[\s\/()]/g, '-');

  return <DashboardLayout style={style} styleClass={styleClass} />;
}

