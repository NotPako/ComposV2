import { useMemo } from 'react';
import styles from './WaveformBackground.module.css';

const VIEWBOX_WIDTH = 1440;
const VIEWBOX_HEIGHT = 360;
const PATH_WIDTH = VIEWBOX_WIDTH * 2;

interface WaveConfig {
  midY: number;
  amplitude: number;
  wavelength: number;
  variant: string;
}

const WAVES: WaveConfig[] = [
  { midY: 110, amplitude: 38, wavelength: 480, variant: styles.wave1 },
  { midY: 175, amplitude: 60, wavelength: 360, variant: styles.wave2 },
  { midY: 235, amplitude: 48, wavelength: 720, variant: styles.wave3 },
  { midY: 295, amplitude: 80, wavelength: 480, variant: styles.wave4 },
];

const buildWavePath = (midY: number, amplitude: number, wavelength: number): string => {
  const halfWave = wavelength / 2;
  const halfWaveCount = Math.ceil(PATH_WIDTH / halfWave);
  let d = `M 0 ${midY}`;
  for (let i = 0; i < halfWaveCount; i++) {
    const startX = i * halfWave;
    const cpX = startX + halfWave / 2;
    const endX = startX + halfWave;
    const cpY = i % 2 === 0 ? midY - amplitude : midY + amplitude;
    d += ` Q ${cpX} ${cpY} ${endX} ${midY}`;
  }
  return d;
};

export const WaveformBackground = () => {
  const paths = useMemo(
    () => WAVES.map((w) => ({ ...w, d: buildWavePath(w.midY, w.amplitude, w.wavelength) })),
    [],
  );

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.glow} />
      <svg
        className={styles.waves}
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        preserveAspectRatio="none"
      >
        {paths.map((wave, idx) => (
          <g key={idx} className={`${styles.wave} ${wave.variant}`}>
            <path d={wave.d} />
          </g>
        ))}
      </svg>
    </div>
  );
};
