import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const toggle = useCallback(() => setIsPlaying(prev => !prev), []);
  const changeSpeed = useCallback((val) => setSpeed(val), []);

  return { isPlaying, speed, toggle, changeSpeed };
}
