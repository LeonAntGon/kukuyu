import Consulta from "@/components/Consulta";
import Foto from "@/components/Foto";
import Galeria from "@/components/Galeria";
import IconoWhatsApp from "@/components/IconoWhatsApp";
import Menu from "@/components/Menu";
import { ENLACES, INSTAGRAM, MAPS, PREGUNTAS } from "@/data/sitio";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const externo = { target: "_blank", rel: "noopener noreferrer" };
const MEDIA = "(min-width: 1240px) 580px, (min-width: 760px) 48vw, 100vw";
const TERCIO = "(min-width: 1240px) 380px, (min-width: 760px) 32vw, 80vw";

export default function Pagina() {
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>

      <header className="cabecera">
        <span className="marca" translate="no">Kukuyú</span>
        <nav aria-label="Secciones">
          <ul className="enlaces">
            {ENLACES.map(([href, texto]) => <li key={href}><a href={href}>{texto}</a></li>)}
            <li><a href={enlaceWhatsApp()} {...externo}>WhatsApp</a></li>
          </ul>
          <Menu />
        </nav>
      </header>

      <main id="contenido" tabIndex={-1}>
      <div className="portada">
        <Foto nombre="pergola-01" prioridad className="portada-foto" sizes="(min-width: 900px) 58vw, 100vw"
          alt="Pérgola de madera con mesa y sillones en el parque, con la luz de la tarde" />
        <div className="portada-texto">
          <h1>Pileta, parque y desayuno casero</h1>
          <p>Cinco cabañas para hasta cuatro personas en San�José, Entre�Ríos.</p>
          <a className="boton" href="#fechas">Ver fechas</a>
        </div>
      </div>

        <section id="cabanas" className="seccion">
          <div className="ancho">
            <div className="intro">
              <h2>Cinco cabañas, cada una con su color</h2>
              <p>Están separadas entre sí y reciben hasta cuatro personas cada una. Todas tienen un dormitorio, estar con cocina, baño, parrilla y lugar para el auto.</p>
            </div>
            <div className="frentes" role="group" aria-label="Frentes de tres de las cinco cabañas" tabIndex={0}>
              <Foto nombre="portada-03" alt="Cabaña de ladrillo y pared coral, con galería, parrilla y mesita" sizes={TERCIO} />
              <Foto nombre="cabanas-exterior-02" alt="Cabaña ocre con galería y un caballo blanco pastando adelante" sizes={TERCIO} />
              <Foto nombre="cabanas-exterior-03" alt="Cabaña verde y ladrillo, vista desde una hamaca paraguaya" sizes={TERCIO} />
            </div>
            <div className="intro adentro">
              <h2>Por dentro</h2>
              <p>Las fotos son de distintas cabañas. Además de los colores, cambian las camas del estar: si tenés preferencia, contanos al consultar.</p>
            </div>
            <div className="ambientes">
              <article>
                <Foto nombre="dormitorio-01" alt="Dormitorio con cama de dos plazas y cubrecama floreado" sizes={MEDIA} />
                <h3>Dormitorio</h3>
                <p>Sommier de dos plazas, vestidor y aire frío/calor. Los colchones se renovaron en 2026.</p>
              </article>
              <article>
                <div className="par">
                  <Foto nombre="estar-01" alt="Estar de paredes verdes con futón y mesa ratona de madera" sizes="(min-width: 1240px) 285px, (min-width: 760px) 24vw, 50vw" />
                  <Foto nombre="camas-individuales-01" alt="Estar con dos camas de una plaza y aire acondicionado" sizes="(min-width: 1240px) 285px, (min-width: 760px) 24vw, 50vw" />
                </div>
                <h3>Estar</h3>
                <p>Futón de dos plazas o dos sommiers de una plaza, según la cabaña. Tiene otro aire frío/calor y TV de 42 pulgadas.</p>
              </article>
              <article>
                <Foto nombre="cocina-comedor-01" alt="Cocina-comedor con desayunador de madera, banquetas y heladera" sizes={MEDIA} />
                <h3>Cocina</h3>
                <p>Heladera con freezer, microondas, anafe, desayunador y vajilla completa.</p>
              </article>
              <article>
                <Foto nombre="bano-01" alt="Baño con ducha, bidet y bacha de chapa sobre una mesada de madera" sizes={MEDIA} />
                <h3>Baño</h3>
                <p>Completo, con ducha, bidet y agua caliente las 24 horas. Los amenities están incluidos.</p>
              </article>
            </div>
            <div className="ademas">
              <h3>En todas las estadías</h3>
              <ul>
                <li>Wifi Starlink</li>
                <li>Desayuno casero</li>
                <li>Picada de bienvenida</li>
                <li>Parrilla propia</li>
                <li>Estacionamiento semicubierto</li>
                <li>Tender para la ropa</li>
                <li>Botiquín y matafuego</li>
                <li>Mascotas bienvenidas</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="parque" className="seccion clara">
          <div className="ancho">
            <h2>Del agua a la sombra, y de ahí a la parrilla</h2>
            <div className="afuera">
              <article className="grande">
                <Foto nombre="pileta-02" alt="Pileta de agua azul con reposeras blancas y sombrillas en el solárium" sizes="(min-width: 1240px) 680px, (min-width: 760px) 57vw, 100vw" />
                <h3>Pileta con solárium</h3>
                <p>Reposeras y sombrillas al borde del agua, en temporada.</p>
              </article>
              <article>
                <Foto nombre="parrilla-02" alt="Galería techada de una cabaña, con parrilla y vista al parque" sizes="(min-width: 1240px) 480px, (min-width: 760px) 40vw, 100vw" />
                <h3>Una parrilla por cabaña</h3>
                <p>Y si se juntan varios, hay un quincho cerrado para 20 personas, también con parrilla.</p>
              </article>
              <article>
                <Foto nombre="pergola-02" alt="Pérgola con deck de madera, sillones y una cortina clara" sizes="(min-width: 1240px) 480px, (min-width: 760px) 40vw, 100vw" />
                <h3>Pérgolas en el parque</h3>
                <p>Con mesa y sillones, para la sobremesa o el mate.</p>
              </article>
              <article className="grande">
                <Foto nombre="portada-01" alt="Hamacas paraguayas en el parque, con la pileta y las sombrillas al fondo" sizes="(min-width: 1240px) 680px, (min-width: 760px) 57vw, 100vw" />
                <h3>Parque para quedarse</h3>
                <p>Hamacas paraguayas, fogón, asador y cancha de tejo.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="desayuno" className="seccion petroleo">
          <div className="ancho desayuno">
            <div>
              <h2>El desayuno va hasta tu cabaña</h2>
              <p>Es casero, está incluido y te lo llevamos por la mañana.</p>
              <p>Va cambiando: tostadas, medialunas o bolas de fraile, budines, mermeladas, dulce de leche, miel, manteca o queso crema. También hay una versión naturista y otra campera, con pan casero.</p>
              <p><strong>¿Alguien es celíaco?</strong> Avisanos antes y preparamos una opción apta.</p>
            </div>
            <Foto nombre="desayuno-02" alt="Bandeja con pan casero, budín, manteca, dulces y queso crema" sizes="(min-width: 1240px) 380px, (min-width: 760px) 32vw, 60vw" />
            <Foto nombre="desayuno-01" alt="Taza de Kukuyú frente a una bandeja con pan casero y budín" sizes="(min-width: 1240px) 280px, (min-width: 760px) 24vw, 40vw" />
          </div>
        </section>

        <section id="galeria" className="seccion">
          <div className="ancho">
            <h2>Recorré el lugar</h2>
            <Galeria />
          </div>
        </section>

        <section id="fechas" className="seccion noche-fondo">
          <div className="ancho">
            <div className="intro">
              <h2>Elegí tus noches</h2>
              <p>Kukuyú quiere decir luciérnaga en quechua. Por eso cada noche que elegís se enciende.</p>
            </div>
            <Consulta />
          </div>
        </section>

        <section id="ubicacion" className="seccion">
          <div className="ancho ubicacion">
            <Foto nombre="parrilla-03" alt="Parrilla y tranquera de madera, con el sol bajando sobre el campo" sizes={MEDIA} />
            <div>
              <h2>Estamos en San{"\u00a0"}José, Entre{"\u00a0"}Ríos</h2>
              <p>Sobre el camino a Liebig, cerca de las termas, de Colón y de Pueblo Liebig.</p>
              <a className="boton" href={MAPS} {...externo}>Abrir en Google Maps<span className="oculto"> (se abre en otra pestaña)</span></a>
            </div>
          </div>
        </section>

        <section id="preguntas" className="seccion clara">
          <div className="ancho preguntas">
            <h2>Preguntas frecuentes</h2>
            <div>
              {PREGUNTAS.map(([p, r]) => (
                <details key={p}><summary>{p}</summary><p>{r}</p></details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="ancho pie">
          <div>
            <p className="marca" translate="no">Kukuyú</p>
            <p>Complejo de cabañas en San José, Entre Ríos</p>
          </div>
          <ul>
            <li><a href={enlaceWhatsApp()} {...externo}>WhatsApp +54 9 11 6996-3026</a></li>
            <li><a href={INSTAGRAM} {...externo}>Instagram</a></li>
          </ul>
          <p className="muestra">Página de muestra. Las reservas se confirman por WhatsApp.</p>
        </div>
      </footer>

      <aside aria-label="Contacto rápido">
        <a className="barra-wa" href={enlaceWhatsApp()} {...externo}><IconoWhatsApp />Escribinos por WhatsApp</a>
      </aside>
    </>
  );
}
