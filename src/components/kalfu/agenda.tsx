'use client';

import { useState } from 'react';
import { enlaceWhatsapp, ocasiones, pesos, terapias } from '@/lib/negocio';
import { useAgenda, type Modo } from './agenda-context';

const modos: { id: Modo; nombre: string }[] = [
  { id: 'mi', nombre: 'Para mí' },
  { id: 'regalo', nombre: 'Para regalar' },
  { id: 'empresa', nombre: 'Para mi empresa' },
];

const jornadas = ['En la mañana', 'En la tarde', 'Cualquier hora'];
const grupos = ['Hasta 10', '10 a 30', '30 a 60', 'Más de 60'];

function fechaLegible(iso: string) {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
}

function Opciones({
  titulo,
  nombre,
  opciones,
  valor,
  onCambio,
}: {
  titulo: string;
  nombre: string;
  opciones: { id: string; nombre: string }[];
  valor: string;
  onCambio: (id: string) => void;
}) {
  return (
    <fieldset className="campo">
      <legend>{titulo}</legend>
      <div className="opciones">
        {opciones.map((o) => (
          <label key={o.id} className="opcion">
            <input type="radio" name={nombre} value={o.id} checked={valor === o.id} onChange={() => onCambio(o.id)} />
            <span>{o.nombre}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const lista = (xs: string[]) => xs.map((x) => ({ id: x, nombre: x }));

export function Agenda() {
  const { modo, setModo, terapia: terapiaId, setTerapia } = useAgenda();
  const [jornada, setJornada] = useState(jornadas[2]);
  const [fecha, setFecha] = useState('');
  const [nombre, setNombre] = useState('');
  const [para, setPara] = useState('');
  const [ocasionId, setOcasion] = useState(ocasiones[0].id);
  const [grupo, setGrupo] = useState(grupos[1]);

  const terapia = terapias.find((t) => t.id === terapiaId) ?? terapias[0];
  const ocasion = ocasiones.find((o) => o.id === ocasionId) ?? ocasiones[0];
  const yo = nombre.trim();
  const dia = fecha ? fechaLegible(fecha) : '';
  const firma = yo ? ` Soy ${yo}.` : '';

  const textos: Record<Modo, string> = {
    mi:
      `Hola, quiero agendar una hora de ${terapia.nombre.toLowerCase()}.` +
      (dia ? ` Me acomoda el ${dia}` : ' Me acomoda') +
      `${dia ? ', ' : ' '}${jornada === jornadas[2] ? 'a cualquier hora' : jornada.toLowerCase()}.${firma}`,
    regalo:
      `Hola, quiero una tarjeta de regalo de ${terapia.nombre.toLowerCase()}` +
      `${para.trim() ? ` para ${para.trim()}` : ''}${yo ? `, de parte de ${yo}` : ''}.`,
    empresa:
      `Hola, quiero cotizar ${ocasion.frase} para un grupo de ${grupo.toLowerCase()} personas` +
      `${dia ? `, el ${dia}` : ''}.${firma}`,
  };
  const texto = textos[modo];

  const elegirTerapia = (
    <Opciones
      titulo={modo === 'regalo' ? '¿Qué quieres regalar?' : '¿Qué terapia quieres?'}
      nombre="terapia"
      opciones={terapias}
      valor={terapiaId}
      onCambio={setTerapia}
    />
  );
  const elegirFecha = (
    <label className="campo">
      <span>¿Qué día? (opcional)</span>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
    </label>
  );
  const tuNombre = (
    <label className="campo">
      <span>Tu nombre</span>
      <input type="text" autoComplete="name" maxLength={40} value={nombre} onChange={(e) => setNombre(e.target.value)} />
    </label>
  );

  return (
    <section id="agenda" className="agenda">
      <div className="ancho">
        <h2>Agenda por WhatsApp</h2>
        <p className="bajada">Elige lo que necesitas y el mensaje queda escrito. Tú solo lo envías.</p>

        <div className="modos" role="group" aria-label="¿Para quién es?">
          {modos.map((m) => (
            <button key={m.id} type="button" aria-pressed={modo === m.id} onClick={() => setModo(m.id)}>
              {m.nombre}
            </button>
          ))}
        </div>

        <div className="agenda-cuerpo">
          <div className="formulario" key={modo}>
            {modo === 'mi' && (
              <>
                {elegirTerapia}
                <Opciones titulo="¿A qué hora te acomoda?" nombre="jornada" opciones={lista(jornadas)} valor={jornada} onCambio={setJornada} />
                <div className="par">
                  {elegirFecha}
                  {tuNombre}
                </div>
              </>
            )}
            {modo === 'regalo' && (
              <>
                {elegirTerapia}
                <div className="par">
                  <label className="campo">
                    <span>¿Para quién es?</span>
                    <input type="text" maxLength={24} value={para} onChange={(e) => setPara(e.target.value)} />
                  </label>
                  {tuNombre}
                </div>
              </>
            )}
            {modo === 'empresa' && (
              <>
                <Opciones titulo="¿Cuál es la ocasión?" nombre="ocasion" opciones={ocasiones} valor={ocasionId} onCambio={setOcasion} />
                <Opciones titulo="¿Cuántas personas son?" nombre="grupo" opciones={lista(grupos)} valor={grupo} onCambio={setGrupo} />
                <div className="par">
                  {elegirFecha}
                  {tuNombre}
                </div>
              </>
            )}
          </div>

          <div className="resultado">
            {modo === 'regalo' && (
              <div className="tarjeta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/kalfu/flor-blanca.png" alt="" width={480} height={480} />
                <p className="tarjeta-titulo" key={terapia.id}>{terapia.nombre}</p>
                <dl>
                  <div><dt>Para</dt><dd>{para}</dd></div>
                  <div><dt>De</dt><dd>{nombre}</dd></div>
                </dl>
              </div>
            )}
            <div className="mensaje">
              <p key={texto}>{texto}</p>
            </div>
            {modo !== 'empresa' && terapia.precio && (
              <p className="valor">
                {terapia.nombre}{terapia.duracion && `, ${terapia.duracion}`}: <strong>{pesos(terapia.precio)}</strong>
              </p>
            )}
            <a className="boton boton-azul" href={enlaceWhatsapp(texto)} target="_blank" rel="noopener noreferrer">
              Abrir en WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
