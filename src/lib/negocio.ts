/**
 * Todo lo que cambia de la página vive en este archivo.
 *
 * Los datos salen del Instagram activo de Kalfú (@kalfu.terapiasholisticasspa),
 * revisado el 27-12-2026, y del pendón que aparece en sus fotos. Kalfú todavía
 * no los confirma: mientras `esMuestra` sea true, la página lo avisa y pide a
 * los buscadores que no la indexen.
 */
export const esMuestra = true;

export const negocio = {
  nombre: 'Kalfú Terapias Holísticas',
  /** Solo números, con código de país. */
  whatsapp: '56973134725',
  telefono: '+56 9 7313 4725',
  correo: 'kalfu.terapiasholisticas@gmail.com',
  instagram: 'kalfu.terapiasholisticasspa',
  direccion: 'Paseo Montt 637, local 16, Curicó',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Manuel%20Montt%20637%2C%20Curic%C3%B3',
};

export type Terapia = {
  id: string;
  nombre: string;
  detalle: string;
  /** Solo si Kalfú lo publicó. */
  duracion?: string;
  /** Pesos chilenos, de sus publicaciones de diciembre de 2026. */
  precio?: number;
};

export const terapias: Terapia[] = [
  {
    id: 'relajante',
    nombre: 'Masaje relajante',
    detalle: 'Un momento para descansar y soltar, con aceites esenciales.',
    duracion: '30 minutos',
    precio: 19900,
  },
  {
    id: 'descontracturante',
    nombre: 'Masaje descontracturante',
    detalle: 'Para las zonas duras y la tensión acumulada del cuerpo.',
    duracion: '30 minutos',
    precio: 19900,
  },
  {
    id: 'expres',
    nombre: 'Masaje exprés',
    detalle: 'En silla y con ropa, para soltar la carga del día.',
    duracion: '15 minutos',
    precio: 9990,
  },
  {
    id: 'pies',
    nombre: 'Hidromasaje de pies',
    detalle: 'Agua, aceites de lavanda y Balance, y un masaje para cerrar.',
  },
  {
    id: 'auriculoterapia',
    nombre: 'Auriculoterapia',
    detalle: 'Un acompañamiento para los momentos de estrés y tensión.',
  },
  {
    id: 'biomagnetismo',
    nombre: 'Biomagnetismo',
    detalle: 'Terapia con imanes, para buscar equilibrio y bienestar general.',
  },
  {
    id: 'floral',
    nombre: 'Terapia floral',
    detalle: 'Flores de Bach para acompañar tus emociones.',
  },
  {
    id: 'aromaterapia',
    nombre: 'Aromaterapia',
    detalle: 'Aceites esenciales dōTERRA para respirar y relajarte.',
  },
];

export const ocasiones = [
  { id: 'pausa', nombre: 'Pausa en la oficina', frase: 'una pausa de masajes en la oficina' },
  { id: 'paseo', nombre: 'Paseo de empresa', frase: 'un paseo de empresa' },
  { id: 'jornada', nombre: 'Jornada de bienestar', frase: 'una jornada de bienestar' },
  { id: 'colegio', nombre: 'Colegio o feria', frase: 'una actividad en un colegio o feria' },
];

export const pesos = (n: number) => '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const enlaceWhatsapp = (texto: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;
