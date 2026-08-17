"use client";

import { Fragment, useMemo, useState, type ReactNode } from "react";
import {
  CANALES,
  CLIENTES,
  DISPARADORES,
  type Canal,
  type Cliente,
  type Hallazgo,
} from "@/lib/datos";
import {
  IconoAlerta,
  IconoCorreo,
  IconoFlecha,
  IconoFormulario,
  IconoLlamada,
  IconoReloj,
  IconoVisto,
  IconoWhatsapp,
  LogoCiclo,
} from "@/components/iconos";

type Politica = "abierto" | "lista";
type SinRespuesta = "cierra" | "tarea";
type Veredicto = "cerrado" | "consultor";

function veredictoDe(c: Cliente, politica: Politica, sinRespuesta: SinRespuesta): Veredicto {
  if (!c.respondio) return sinRespuesta === "tarea" ? "consultor" : "cerrado";
  if (politica === "lista") return c.hallazgos.length > 0 ? "consultor" : "cerrado";
  return c.veredictoAbierto;
}

function hallazgosDe(c: Cliente, politica: Politica): Hallazgo[] {
  if (!c.respondio) return [];
  return politica === "lista" ? c.hallazgos : c.hallazgos.filter((h) => !h.soloConLista);
}

function iconoCanal(canal: Canal) {
  if (canal === "llamada") return <IconoLlamada />;
  if (canal === "formulario") return <IconoFormulario />;
  if (canal === "correo") return <IconoCorreo />;
  return <IconoWhatsapp />;
}

function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

function Texto({
  texto,
  marcas,
  encendidas,
}: {
  texto: string;
  marcas?: string[];
  encendidas: Set<string>;
}) {
  if (!marcas || marcas.length === 0) return <>{texto}</>;

  const partes: ReactNode[] = [];
  let resto = texto;
  let clave = 0;

  while (resto.length > 0) {
    let mejor: { idx: number; marca: string } | null = null;
    for (const m of marcas) {
      const i = resto.indexOf(m);
      if (i >= 0 && (mejor === null || i < mejor.idx)) mejor = { idx: i, marca: m };
    }
    if (!mejor) {
      partes.push(<Fragment key={clave++}>{resto}</Fragment>);
      break;
    }
    if (mejor.idx > 0) partes.push(<Fragment key={clave++}>{resto.slice(0, mejor.idx)}</Fragment>);
    partes.push(
      <span
        key={clave++}
        className={"subrayado" + (encendidas.has(mejor.marca) ? " encendido" : "")}
      >
        {mejor.marca}
      </span>,
    );
    resto = resto.slice(mejor.idx + mejor.marca.length);
  }

  return <>{partes}</>;
}

export default function Consola() {
  const [clienteId, setClienteId] = useState(CLIENTES[0].id);
  const [politica, setPolitica] = useState<Politica>("abierto");
  const [sinRespuesta, setSinRespuesta] = useState<SinRespuesta>("cierra");

  const cliente = useMemo(
    () => CLIENTES.find((c) => c.id === clienteId) ?? CLIENTES[0],
    [clienteId],
  );

  const hallazgos = useMemo(() => hallazgosDe(cliente, politica), [cliente, politica]);
  const veredicto = veredictoDe(cliente, politica, sinRespuesta);
  const encendidas = useMemo(() => new Set(hallazgos.map((h) => h.cita)), [hallazgos]);

  const suben = CLIENTES.filter(
    (c) => veredictoDe(c, politica, sinRespuesta) === "consultor",
  ).length;
  const contestadas = CLIENTES.filter((c) => c.respondio).length;

  const tareas = useMemo(() => {
    if (!cliente.respondio) {
      if (sinRespuesta !== "tarea") return [];
      return [
        {
          titulo: "Revisión sin respuesta, dos intentos agotados",
          cuerpo: cliente.notaSinRespuesta ?? "",
          cita: "",
        },
      ];
    }
    return hallazgos.map((h) => ({
      titulo: DISPARADORES.find((d) => d.id === h.disparador)?.etiqueta ?? "Punto a revisar",
      cuerpo: h.nota,
      cita: h.cita,
    }));
  }, [cliente, hallazgos, sinRespuesta]);

  const ocultosPorCriterio = cliente.respondio
    ? cliente.hallazgos.filter((h) => h.soloConLista).length
    : 0;

  return (
    <>
      <header className="cabecera">
        <div className="marco cabecera-fila">
          <div className="marca">
            <LogoCiclo />
            <div>
              <div className="marca-nombre">Revisión Continua</div>
              <div className="marca-sub">Seguimiento periódico de clientes</div>
            </div>
          </div>
          <div className="cabecera-datos">
            <div className="dato">
              <div className="dato-cifra">{CLIENTES.length}</div>
              <div className="dato-rotulo">Clientes en el ciclo</div>
            </div>
            <div className="dato">
              <div className="dato-cifra">
                {contestadas} de {CLIENTES.length}
              </div>
              <div className="dato-rotulo">Revisiones contestadas</div>
            </div>
            <div className="dato">
              <div className={"dato-cifra" + (suben > 0 ? " alerta" : "")}>{suben}</div>
              <div className="dato-rotulo">Suben a un consultor</div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="marco portada">
          <div>
            <h1 className="titulo">
              La revisión bimestral de agosto, desde la pregunta hasta la tarea del consultor.
            </h1>
            <p className="entradilla">
              Cinco clientes con protección de datos contratada, la misma campaña automática y
              cuatro canales distintos de respuesta. Lo que decide si una conversación termina
              archivada o encima de la mesa de un consultor no es lo lista que sea la
              conversación, son las dos reglas de la derecha.
            </p>
          </div>

          <div className="politica">
            <div className="politica-titulo">Regla de escalado</div>

            <div className="regla">
              <div className="regla-pregunta">¿Quién decide que una respuesta necesita consultor?</div>
              <div className="opciones">
                <button
                  type="button"
                  className={"opcion" + (politica === "abierto" ? " activa" : "")}
                  onClick={() => setPolitica("abierto")}
                  aria-pressed={politica === "abierto"}
                >
                  La IA, con criterio abierto
                </button>
                <button
                  type="button"
                  className={"opcion" + (politica === "lista" ? " activa" : "")}
                  onClick={() => setPolitica("lista")}
                  aria-pressed={politica === "lista"}
                >
                  El contraste con los supuestos del servicio
                </button>
              </div>
            </div>

            <div className="regla">
              <div className="regla-pregunta">¿Y cuando el cliente no contesta?</div>
              <div className="opciones">
                <button
                  type="button"
                  className={"opcion" + (sinRespuesta === "cierra" ? " activa" : "")}
                  onClick={() => setSinRespuesta("cierra")}
                  aria-pressed={sinRespuesta === "cierra"}
                >
                  El ciclo se cierra y vuelve en dos meses
                </button>
                <button
                  type="button"
                  className={"opcion" + (sinRespuesta === "tarea" ? " activa" : "")}
                  onClick={() => setSinRespuesta("tarea")}
                  aria-pressed={sinRespuesta === "tarea"}
                >
                  Queda tarea abierta con el responsable
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="marco rejilla">
          <section className="tarjeta">
            <div className="tarjeta-cabeza">
              <span className="tarjeta-titulo">Cartera</span>
              <span className="tarjeta-titulo">Agosto</span>
            </div>
            {CLIENTES.map((c) => {
              const v = veredictoDe(c, politica, sinRespuesta);
              return (
                <button
                  type="button"
                  key={c.id}
                  className={"cliente" + (c.id === clienteId ? " activo" : "")}
                  onClick={() => setClienteId(c.id)}
                  aria-pressed={c.id === clienteId}
                >
                  <div className="cliente-nombre">{c.empresa}</div>
                  <div className="cliente-linea">
                    <span className={"punto " + (v === "consultor" ? "rojo" : "verde")} />
                    <span className={"estado-texto " + (v === "consultor" ? "rojo" : "verde")}>
                      {v === "consultor" ? "Requiere consultor" : "Ciclo cerrado"}
                    </span>
                  </div>
                  <div className="cliente-sector">{c.sector}</div>
                </button>
              );
            })}
          </section>

          <section className="tarjeta">
            <div className="hilo-cabeza">
              <div className="hilo-empresa">{cliente.empresa}</div>
              <div className="hilo-meta">
                {cliente.contacto}. {cliente.ciclo}. Última revisión el {cliente.ultimaRevision}.
              </div>
              <div className="etiquetas">
                <span className="etiqueta canal">
                  {iconoCanal(cliente.canal)}
                  {CANALES[cliente.canal]}
                </span>
                {cliente.servicios.map((s) => (
                  <span className="etiqueta" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="hilo-meta" style={{ marginTop: 10 }}>
                {cliente.rotuloHilo}
              </div>
            </div>

            <div className="hilo">
              {cliente.conversacion.map((m, i) => (
                <div
                  key={`${cliente.id}-${i}`}
                  className={"burbuja-fila" + (m.de === "cliente" ? " cliente-lado" : "")}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <div
                    className={"burbuja " + (m.de === "cliente" ? "cliente-burbuja" : "sistema")}
                  >
                    <Texto texto={m.texto} marcas={m.marcas} encendidas={encendidas} />
                    <div className="burbuja-hora">{m.hora}</div>
                  </div>
                </div>
              ))}
              {!cliente.respondio && (
                <div className="silencio">
                  Sin respuesta en los cuatro días siguientes al segundo aviso.
                </div>
              )}
            </div>
          </section>

          <section className="tarjeta columna-salida">
            <div className={"veredicto " + veredicto}>
              <div className="veredicto-fila">
                {veredicto === "consultor" ? <IconoAlerta /> : <IconoVisto />}
                <span className="veredicto-texto">
                  {veredicto === "consultor"
                    ? "Sube a una persona"
                    : "Ciclo cerrado sin novedades"}
                </span>
              </div>
              <div className="veredicto-nota">
                {veredicto === "consultor"
                  ? `${tareas.length} ${tareas.length === 1 ? "tarea creada y asignada" : "tareas creadas y asignadas"} a ${cliente.responsable}.`
                  : `El resumen se archiva en la ficha y la siguiente revisión queda fijada para el ${cliente.proxima}.`}
              </div>
            </div>

            <div className="bloque">
              <div className="bloque-rotulo">Resumen para el consultor</div>
              <p className="resumen">
                {politica === "lista" ? cliente.resumenLista : cliente.resumenAbierto}
              </p>
            </div>

            {politica === "lista" ? (
              <div className="bloque">
                <div className="bloque-rotulo">Contraste con los supuestos del servicio</div>
                <div className="lista-disparadores">
                  {DISPARADORES.map((d) => {
                    let texto = "Sin preguntar";
                    let clase = "pendiente";
                    if (!cliente.respondio) {
                      texto = "Sin verificar";
                    } else if (hallazgos.some((h) => h.disparador === d.id)) {
                      texto = "Detectado";
                      clase = "detectado";
                    } else if (cliente.preguntados.includes(d.id)) {
                      texto = "Sin cambios";
                      clase = "limpio";
                    }
                    return (
                      <div className="disparador" key={d.id}>
                        <div className="disparador-texto">
                          <div className="disparador-nombre">{d.etiqueta}</div>
                          <div className="disparador-obliga">{d.obliga}</div>
                        </div>
                        <span className={"disparador-estado " + clase}>{texto}</span>
                      </div>
                    );
                  })}
                </div>
                {ocultosPorCriterio > 0 && (
                  <div className="aviso">
                    <strong>
                      {ocultosPorCriterio === 1
                        ? "Este punto no lo levantaba el criterio abierto."
                        : "Estos puntos no los levantaba el criterio abierto."}
                    </strong>{" "}
                    El cliente lo contó de pasada y sin darle importancia, así que no parecía
                    relevante. Contra la lista de supuestos sí encaja, y por eso llega a una
                    persona en lugar de quedarse en el archivo.
                  </div>
                )}
              </div>
            ) : (
              <div className="bloque">
                <div className="bloque-rotulo">Criterio aplicado</div>
                <p className="vacio">
                  El modelo juzga por su cuenta qué merece llegar a una persona. No hay una lista
                  de supuestos contra la que contrastar lo que el cliente ha contestado, así que
                  lo que al modelo no le parezca relevante no deja rastro en ningún sitio.
                </p>
              </div>
            )}

            <div className="bloque">
              <div className="bloque-rotulo">Lo que ocurre a continuación</div>
              {tareas.length > 0 ? (
                tareas.map((t, i) => (
                  <div className="tarea" key={`${cliente.id}-${politica}-${i}`}>
                    <div className="tarea-cabeza">
                      <span className="tarea-titulo">{t.titulo}</span>
                      <span className="tarea-prioridad">Revisar</span>
                    </div>
                    {t.cita && <div className="hallazgo-cita">&laquo;{t.cita}&raquo;</div>}
                    <div className="tarea-cuerpo">{t.cuerpo}</div>
                    <div className="tarea-pie">
                      <span className="avatar">{iniciales(cliente.responsable)}</span>
                      <span className="tarea-asignada">
                        Asignada a {cliente.responsable}, con la conversación completa adjunta.
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="accion">
                    <span className="accion-icono">
                      <IconoVisto size={14} />
                    </span>
                    <span>
                      {cliente.respondio
                        ? "El resumen y la conversación completa quedan archivados en la ficha del cliente."
                        : "El ciclo se cierra sin novedades y no llega aviso a ningún consultor."}
                    </span>
                  </div>
                  <div className="accion">
                    <span className="accion-icono">
                      <IconoReloj size={14} />
                    </span>
                    <span>La siguiente revisión se programa para el {cliente.proxima}.</span>
                  </div>
                  <div className="accion">
                    <span className="accion-icono">
                      <IconoFlecha size={14} />
                    </span>
                    <span>
                      El cliente pasa al estado al día hasta esa fecha, y así lo ve cualquiera del
                      equipo que abra su ficha.
                    </span>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="pie">
        <div className="marco pie-fila">
          <p className="pie-texto">
            Las empresas, las conversaciones, las fechas y los responsables de esta página son
            inventados y sirven de ejemplo. Ningún dato ni cifra corresponde a un cliente real ni
            a una situación real.
          </p>
          <span className="pie-marca">Revisión Continua, 2026</span>
        </div>
      </footer>
    </>
  );
}
