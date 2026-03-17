export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.2rem',
      marginTop: '2rem',
    }}>
      {/* 재생/정지 버튼 */}
      <button
        onClick={onToggle}
        aria-label={isPlaying ? '정지' : '춤추기 시작'}
        style={{
          padding: '0.75rem 2.5rem',
          fontSize: '1.1rem',
          fontWeight: 700,
          borderRadius: '50px',
          border: 'none',
          cursor: 'pointer',
          background: isPlaying
            ? 'linear-gradient(135deg, #ff6b9d, #ff4757)'
            : 'linear-gradient(135deg, #6c63ff, #a29bfe)',
          color: 'white',
          boxShadow: isPlaying
            ? '0 0 20px rgba(255,107,157,0.5)'
            : '0 0 20px rgba(108,99,255,0.5)',
          transition: 'all 0.3s ease',
          transform: 'scale(1)',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isPlaying ? '⏹ 멈추기' : '▶ 춤추기!'}
      </button>

      {/* 속도 조절 */}
      {isPlaying && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <span style={{ color: '#a29bfe', fontSize: '0.9rem' }}>🐢</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={e => onSpeedChange(Number(e.target.value))}
            aria-label="속도 조절"
            style={{ width: '120px', accentColor: '#6c63ff', cursor: 'pointer' }}
          />
          <span style={{ color: '#ff6b9d', fontSize: '0.9rem' }}>🐇</span>
          <span style={{ color: 'white', fontSize: '0.85rem', minWidth: '50px' }}>
            x{speed}
          </span>
        </div>
      )}
    </div>
  );
}
