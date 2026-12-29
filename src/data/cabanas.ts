import type { NombreFoto } from "@/components/Foto";

export type FotoCabana = readonly [nombre: NombreFoto, alt: string];

export type Cabana = {
  /** Tiene que ser igual al slug de la cabaña en el panel de Zentt. Forma la dirección /cabanas/<slug>. */
  slug: string;
  nombre: string;
  /** Qué parte de la foto del frente se ve cuando se recorta en vertical. */
  encuadre: string;
  /** La primera es el frente. Con cinco fotos el mosaico queda parejo. */
  fotos: readonly FotoCabana[];
  /** true mientras no se sepa qué fotos son de esta cabaña: la página lo aclara. */
  fotosDeReferencia: boolean;
};

const dormitorio1: FotoCabana = ["dormitorio-01", "Dormitorio con cama de dos plazas y cubrecama floreado"];
const dormitorio2: FotoCabana = ["dormitorio-02", "Cama de dos plazas con respaldo de madera y toallas en forma de cisne"];
const estar: FotoCabana = ["camas-individuales-01", "Estar con dos camas de una plaza y aire acondicionado"];
const comedor: FotoCabana = ["cocina-comedor-01", "Cocina-comedor con desayunador de madera, banquetas y heladera"];
const mesada: FotoCabana = ["cocina-01", "Mesada de granito con tazas colgadas y mates"];
const bano1: FotoCabana = ["bano-01", "Baño con ducha, bidet y bacha de chapa sobre una mesada de madera"];
const bano2: FotoCabana = ["bano-02", "Ducha con revestimiento símil madera"];

// PROVISORIO: faltan los nombres reales y saber qué fotos y qué camas tiene cada una.
export const CABANAS: readonly Cabana[] = [
  {
    slug: "cabana-1", nombre: "Cabaña 1", encuadre: "62% 50%", fotosDeReferencia: true,
    fotos: [["portada-03", "Cabaña de ladrillo y pared coral, con galería, parrilla y mesita"], dormitorio1, comedor, estar, bano1],
  },
  {
    slug: "cabana-2", nombre: "Cabaña 2", encuadre: "44% 50%", fotosDeReferencia: true,
    fotos: [["cabanas-exterior-02", "Cabaña ocre con galería y un caballo blanco pastando adelante"], dormitorio2, mesada, estar, bano2],
  },
  {
    slug: "cabana-3", nombre: "Cabaña 3", encuadre: "46% 50%", fotosDeReferencia: true,
    fotos: [["cabanas-exterior-03", "Cabaña verde y ladrillo, vista desde una hamaca paraguaya"], dormitorio2, comedor, mesada, bano1],
  },
  {
    slug: "cabana-4", nombre: "Cabaña 4", encuadre: "48% 50%", fotosDeReferencia: true,
    fotos: [["cabanas-exterior-01", "Cabaña coral con galería techada y parrilla de ladrillo"], dormitorio1, mesada, estar, bano2],
  },
  {
    slug: "cabana-5", nombre: "Cabaña 5", encuadre: "10% 50%", fotosDeReferencia: true,
    fotos: [["parrilla-03", "Cabaña de pared bordó con su parrilla y el sol bajando sobre el campo"], dormitorio2, comedor, estar, bano1],
  },
];

/** Lo que tienen todas, según los datos confirmados. */
export const EQUIPAMIENTO = [
  ["Dormitorio", "Sommier de dos plazas, vestidor y aire frío/calor. Los colchones se renovaron en 2026."],
  ["Estar", "Futón de dos plazas o dos sommiers de una plaza, según la cabaña. Tiene otro aire frío/calor y TV de 42 pulgadas."],
  ["Cocina", "Heladera con freezer, microondas, anafe, desayunador y vajilla completa."],
  ["Baño", "Completo, con ducha, bidet y agua caliente las 24 horas. Los amenities están incluidos."],
  ["Afuera", "Parrilla propia y estacionamiento semicubierto."],
] as const;
