import { useAnimation } from './hooks/useAnimation';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import './styles/global.css';
import './styles/animations.css';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: isPlaying
        ? 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460, #533483)'
        : 'linear-gradient(135deg, #1a1a2e, #16213e)',
      backgroundSize: '400% 400%',
      animation: isPlaying ? 'bgPulse 4s ease infinite' : 'none',
      padding: '2rem',
      transition: 'background 0.5s ease',
    }}>

      <h1 style={{
        color: isPlaying ? '#ff6b9d' : '#a29bfe',
        fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
        fontWeight: 800,
        marginBottom: '0.5rem',
        letterSpacing: '0.05em',
        textAlign: 'center',
        transition: 'color 0.3s ease',
        textShadow: isPlaying ? '0 0 20px rgba(255,107,157,0.6)' : 'none',
      }}>
        {isPlaying ? '🎉 냥이가 춤춰요! 🎉' : '🐱 냥이를 춤추게 해줘요!'}
      </h1>

      <p style={{
        color: '#636e72',
        fontSize: 'clamp(0.8rem, 2.5vw, 1rem)',
        marginBottom: '2.5rem',
        textAlign: 'center',
      }}>
        {isPlaying ? '신나는 댄스 타임 ♪♫' : '아래 버튼을 눌러보세요 👇'}
      </p>

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '30px',
        padding: '2.5rem 3rem',
        backdropFilter: 'blur(10px)',
        border: isPlaying
          ? '1px solid rgba(255,107,157,0.3)'
          : '1px solid rgba(255,255,255,0.1)',
        transition: 'border 0.3s ease',
      }}>
        <DancingCat isPlaying={isPlaying} speed={speed} />
        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />
      </div>

      <p style={{ color: '#444', fontSize: '0.75rem', marginTop: '2rem' }}>
        Claude Code로 만든 고양이 댄스 페이지 🐾
      </p>
    </div>
  );
}
