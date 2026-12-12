/**
 * «®» de marca registrada junto al logotipo (OEPM M4364283, marca figurativa).
 *
 * Va como es habitual: pequeño, fuera del dibujo, arriba a la derecha de la
 * «q» y alineado con la parte alta de la «b» y la «l». El PNG del logo no se
 * toca. Se dibuja en las coordenadas del PNG (1935×911), así que escala con el
 * logo a cualquier altura. Envuelve la imagen del logo, que debe llevar solo
 * su tamaño (h-… w-auto); los márgenes van en `className`.
 */
export default function MarcaLogo({
  children,
  blanco = false,
  className = "",
}: {
  children: React.ReactNode;
  /** Para logo-white.png; si no, el gris del logo negro. */
  blanco?: boolean;
  className?: string;
}) {
  return (
    <span className={`relative flex w-fit ${className}`}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 1935 911"
        overflow="visible"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <text
          x="1846"
          y="394"
          fontSize="230"
          fontWeight="700"
          fill={blanco ? "#FFFFFF" : "#373736"}
        >
          ®
        </text>
      </svg>
    </span>
  );
}
