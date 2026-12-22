const up = "https://ortegadental.es/wp-content/uploads";
export const url = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
export const clinic = {
  name: "Ortega Dental", street: "C/ Hermanos Lirola, 22 Bajo", city: "04700 El Ejido (Almería)",
  landline: "950 48 18 08", mobile: "655 021 710", email: "info@ortegadental.es",
  hours: "Lunes a viernes, de 10:00 a 13:00 y de 16:00 a 20:00",
  maps: "https://www.google.com/maps/search/?api=1&query=Ortega+Dental+Hermanos+Lirola+22+El+Ejido",
  embed: "https://maps.google.com/maps?q=C%2F%20Hermanos%20Lirola%2C%2022%2C%2004700%20El%20Ejido&z=17&output=embed",
};
export const tel = (n: string) => `tel:+34${n.replaceAll(" ", "")}`;
export const nav = [["Inicio", "#inicio"], ["La clínica", "#clinica"], ["Tratamientos", "#tratamientos"], ["Contacto", "#contacto"]];
export const social = [["Facebook", "https://www.facebook.com/ortegadental22"], ["Instagram", "https://www.instagram.com/ortega.dental/"]];
export const legal = [["Aviso legal", "aviso-legal"], ["Privacidad", "politica-de-privacidad"], ["Cookies", "politica-de-cookies"], ["Accesibilidad", "declaracion-de-accesibilidad"]]
  .map(([t, s]) => [t, `https://ortegadental.es/${s}`]);
export const images = {
  logo: `${up}/2021/11/cropped-ortega-dental-logo-166x99.png`,
  hero: `${up}/2023/03/atencion_personalizada_dentista.jpg`,
  intro: `${up}/2023/03/clinica_vertical_ortega.jpg`,
  doctor: `${up}/2023/03/manolo_ortega_3.jpg`,
  gallery: ["2023/03/clinica_dental_almeria_provincia", "2023/03/instrumental_dentista_almeria", "2023/03/estudio_odontologico_paciente", "2023/03/tratamientos_dentales_en_almeria"].map((p) => `${up}/${p}.jpg`),
};
export const treatments = [
  { group: "Cuidado diario", items: [
    ["Odontología general", "Revisiones y diagnóstico de la salud de tu boca."],
    ["Prevención e higiene", "Limpiezas y hábitos para evitar problemas."],
    ["Odontopediatría", "Atención dental para niñas y niños."],
    ["Odontología conservadora", "Reparación de dientes para mantenerlos."]] },
  { group: "Encías, raíz y cirugía", items: [
    ["Periodoncia", "Cuidado de las encías y sus problemas."],
    ["Endodoncia", "Tratamiento del interior del diente."],
    ["Cirugía oral", "Extracciones y otras intervenciones en la boca."],
    ["Implantología", "Reposición de dientes mediante implantes."]] },
  { group: "Sonrisa y función", items: [
    ["Ortodoncia", "Corrección de la posición de dientes y mordida."],
    ["Estética dental", "Mejora del aspecto de la sonrisa."],
    ["Prótesis fija y removible", "Sustitución de piezas perdidas o dañadas."],
    ["Bruxismo", "Atención al apretar o rechinar los dientes."],
    ["Dolor muscular", "Valoración de molestias en la musculatura de la mandíbula."]] },
];
