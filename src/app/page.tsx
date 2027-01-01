import Image from 'next/image';
import { Agenda } from '@/components/kalfu/agenda';
import { AgendaProvider, IrAAgenda } from '@/components/kalfu/agenda-context';
import { Guirnalda } from '@/components/kalfu/guirnalda';
import { enlaceWhatsapp, esMuestra, negocio, pesos, terapias } from '@/lib/negocio';
import './kalfu.css';

const saludo = enlaceWhatsapp('Hola, vi su página y quiero hacerles una consulta.');

export default function Home() {
  return (
    <AgendaProvider>
      {esMuestra && (
        <p className="aviso">Muestra para Kalfú. Los valores son de sus publicaciones de diciembre y falta confirmarlos.</p>
      )}

      <div className="portada">
        <header className="encabezado ancho">
          <a href="#inicio" className="marca" aria-label="Kalfú, inicio">
            <Image src="/images/kalfu/flor-azul.png" alt="" width={56} height={56} priority />
            <Image src="/images/kalfu/kalfu-azul.png" alt="Kalfú" width={92} height={48} priority />
          </a>
          <nav aria-label="Secciones">
            <a href="#terapias">Terapias</a>
            <a href="#empresas">Empresas</a>
            <a href="#visitanos">Visítanos</a>
          </nav>
          <IrAAgenda modo="mi" className="boton boton-azul boton-chico">Agendar</IrAAgenda>
        </header>

        <Guirnalda />

        <main id="inicio" className="ancho portada-cuerpo">
          <div className="portada-texto">
            <h1>Masajes y terapias en el centro de Curicó, o donde trabajas</h1>
            <p>
              Atendemos en Paseo Montt y llevamos la camilla, las sillas y los aceites a empresas, colegios y ferias.
            </p>
            <div className="botones">
              <IrAAgenda modo="mi" className="boton boton-azul">Agendar mi hora</IrAAgenda>
              <IrAAgenda modo="empresa" className="boton boton-blanco">Cotizar para mi empresa</IrAAgenda>
            </div>
          </div>
          <div className="petalo portada-foto">
            <Image
              src="/images/kalfu/equipo-plaza.webp"
              alt="Cinco integrantes del equipo de Kalfú junto a una silla de masajes, bajo su toldo con banderines"
              fill
              priority
              sizes="(min-width: 900px) 46vw, 92vw"
            />
          </div>
        </main>
      </div>

      <section id="terapias" className="terapias ancho">
        <div className="terapias-intro">
          <h2>Terapias</h2>
          <p>Elige una y te llevamos a agendarla.</p>
          <div className="petalo terapias-foto">
            <Image
              src="/images/kalfu/masaje-espalda.webp"
              alt="Una terapeuta de Kalfú masajea la espalda de una persona en silla"
              fill
              sizes="(min-width: 900px) 32vw, 92vw"
            />
          </div>
        </div>
        <ul className="lista">
          {terapias.map((t) => (
            <li key={t.id}>
              <IrAAgenda modo="mi" terapia={t.id} className="fila">
                <span className="fila-nombre">{t.nombre}</span>
                <span className="fila-detalle">{t.detalle}</span>
                <span className="fila-valor">
                  {t.precio ? (
                    <>
                      <strong>{pesos(t.precio)}</strong>
                      {t.duracion}
                    </>
                  ) : (
                    'Consultar valor'
                  )}
                </span>
              </IrAAgenda>
            </li>
          ))}
        </ul>
        <p className="nota">
          Son terapias complementarias: acompañan tu bienestar y no reemplazan la atención médica.
        </p>
      </section>

      <section id="empresas" className="empresas">
        <div className="ancho empresas-cuerpo">
          <div className="empresas-fotos">
            <div className="petalo foto-alta">
              <Image
                src="/images/kalfu/masaje-silla.webp"
                alt="Un terapeuta de Kalfú da un masaje exprés en silla"
                fill
                sizes="(min-width: 900px) 24vw, 46vw"
              />
            </div>
            <div className="petalo petalo-inverso foto-baja">
              <Image
                src="/images/kalfu/masaje-hombros.webp"
                alt="Una terapeuta de Kalfú masajea los hombros de una mujer en silla"
                fill
                sizes="(min-width: 900px) 24vw, 46vw"
              />
            </div>
          </div>
          <div className="empresas-texto">
            <h2>Llevamos el bienestar a tu equipo</h2>
            <p>
              Llegamos con todo lo necesario. Cada persona se sienta, descansa unos minutos y vuelve a lo suyo.
            </p>
            <dl>
              <div>
                <dt>En la oficina</dt>
                <dd>Masaje exprés en silla y aromaterapia durante la jornada.</dd>
              </div>
              <div>
                <dt>En un paseo</dt>
                <dd>Masajes, aromas y respiración al aire libre, para fin de año o verano.</dd>
              </div>
              <div>
                <dt>En colegios y ferias</dt>
                <dd>Un puesto de Kalfú, con su equipo, para quienes asistan.</dd>
              </div>
            </dl>
            <IrAAgenda modo="empresa" className="boton boton-blanco">Cotizar para mi empresa</IrAAgenda>
          </div>
        </div>
      </section>

      <Agenda />

      <section className="equipo ancho">
        <div className="petalo petalo-inverso equipo-foto">
          <Image
            src="/images/kalfu/equipo-biombo.webp"
            alt="El equipo de Kalfú junto a un biombo con su logo"
            fill
            sizes="(min-width: 900px) 46vw, 92vw"
          />
        </div>
        <div>
          <h2>Kalfú es azul en mapudungun</h2>
          <p>
            Es el color del cielo y del agua, y el de nuestros banderines en la plaza. Somos un equipo de terapeutas de
            Curicó que empezó de feria en feria y hoy también te recibe en su propio espacio.
          </p>
          <p>En 2026 ganamos Impulso Chileno, el programa de Fundación Luksic para emprendedores.</p>
        </div>
      </section>

      <section id="visitanos" className="visitanos">
        <div className="ancho visitanos-cuerpo">
          <div>
            <h2>{negocio.direccion}</h2>
            <p>Atendemos con hora agendada.</p>
            <div className="botones">
              <a className="boton boton-blanco" href={negocio.mapa} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
              <a className="boton boton-linea" href={saludo} target="_blank" rel="noopener noreferrer">Hacer una consulta</a>
            </div>
          </div>
          <address>
            <a href={saludo} target="_blank" rel="noopener noreferrer">{negocio.telefono}</a>
            <a href={`mailto:${negocio.correo}`}>{negocio.correo}</a>
            <a href={`https://www.instagram.com/${negocio.instagram}/`} target="_blank" rel="noopener noreferrer">
              @{negocio.instagram}
            </a>
          </address>
        </div>
        <footer className="ancho">
          <Image src="/images/kalfu/kalfu-blanco.png" alt="Kalfú" width={105} height={55} />
          <p>{negocio.nombre}, Curicó</p>
        </footer>
      </section>
    </AgendaProvider>
  );
}
