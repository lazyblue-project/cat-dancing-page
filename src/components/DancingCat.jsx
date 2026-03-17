import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, speed }) {
  const style = isPlaying
    ? { animationDuration: `${0.7 / speed}s` }
    : {};

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* 음표 이펙트 */}
      {isPlaying && (
        <>
          {['♪', '♫', '♩', '♬'].map((note, i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                fontSize: '1.5rem',
                color: ['#ff6b9d', '#ffd700', '#00e5ff', '#b39ddb'][i],
                top: `${[10, 0, 20, 5][i]}%`,
                left: `${[-30, 110, -40, 115][i]}%`,
                animation: `noteFloat ${1 + i * 0.3}s ease-out infinite`,
                animationDelay: `${i * 0.25}s`,
                pointerEvents: 'none',
              }}
            >
              {note}
            </span>
          ))}
        </>
      )}

      <img
        src={catSvg}
        alt="dancing cat"
        className={isPlaying ? 'cat-dancing' : 'cat-idle'}
        style={{
          width: 'clamp(160px, 30vw, 260px)',
          height: 'auto',
          filter: isPlaying
            ? 'drop-shadow(0 0 20px rgba(255,107,157,0.7))'
            : 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))',
          transition: 'filter 0.3s ease',
          ...style,
        }}
      />
    </div>
  );
}
