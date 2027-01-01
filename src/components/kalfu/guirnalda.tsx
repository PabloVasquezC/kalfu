/** La guirnalda de banderines que Kalfú cuelga en su puesto de la plaza. */
const colores = ['#0B3A8F', '#FFFFFF', '#12A5B8', '#FFFFFF'];
const ANCHO = 1600;
const TRAMOS = 2;
const POR_TRAMO = 11;

const caida = (t: number) => 10 + 46 * 4 * t * (1 - t);

export function Guirnalda() {
  const tramo = ANCHO / TRAMOS;
  const cuerda = Array.from({ length: TRAMOS }, (_, i) => {
    const x = i * tramo;
    return `M${x} 10 Q${x + tramo / 2} ${10 + 46 * 2} ${x + tramo} 10`;
  }).join(' ');
  const banderines = Array.from({ length: TRAMOS * POR_TRAMO }, (_, i) => {
    const t = ((i % POR_TRAMO) + 0.5) / POR_TRAMO;
    return {
      x: Math.floor(i / POR_TRAMO) * tramo + t * tramo,
      y: caida(t),
      giro: (0.5 - t) * 26,
      color: colores[i % colores.length],
    };
  });

  return (
    <svg className="guirnalda" viewBox={`0 0 ${ANCHO} 130`} aria-hidden="true">
      <path d={cuerda} fill="none" stroke="#0B3A8F" strokeWidth="2.5" />
      {banderines.map((b, i) => (
        <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.giro.toFixed(1)})`}>
          <path
            className="banderin"
            style={{ animationDelay: `${i * 35}ms, ${900 - (i % 7) * 410}ms` }}
            d="M-25 0 H25 L0 62 Z"
            fill={b.color}
          />
        </g>
      ))}
    </svg>
  );
}
