import Header from "@/components/Header";
import Photo from "@/components/Photo";
import { clinic, images, legal, nav, social, tel, treatments, url } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org", "@type": "Dentist", name: clinic.name, url,
  telephone: tel(clinic.landline).slice(4), email: clinic.email,
  address: { "@type": "PostalAddress", streetAddress: clinic.street, postalCode: "04700", addressLocality: "El Ejido", addressRegion: "Almería", addressCountry: "ES" },
  openingHours: ["Mo-Fr 10:00-13:00", "Mo-Fr 16:00-20:00"], sameAs: social.map(([, h]) => h),
};
const Links = ({ list }: { list: string[][] }) => (
  <ul className="space-y-2">{list.map(([t, h]) => <li key={h}><a className="link" href={h}>{t}</a></li>)}</ul>
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section id="inicio" className="wrap grid items-center gap-10 py-12 md:grid-cols-[5fr_6fr] md:py-20">
          <div>
            <h1 className="text-5xl leading-[1.05] lg:text-7xl">Cuidamos tu sonrisa, cuidamos de ti</h1>
            <p className="mt-6 max-w-md text-lg">Clínica dental en El Ejido (Almería), con atención para adultos y niños.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a className="btn" href="#contacto">Solicitar información</a>
              <a className="link" href="#tratamientos">Ver tratamientos</a>
            </div>
          </div>
          <Photo src={images.hero} alt="Atención a un paciente en Ortega Dental" priority className="aspect-[4/5] rounded-t-full" />
        </section>

        <section id="clinica" className="bg-mist py-20">
          <div className="wrap grid items-center gap-12 md:grid-cols-2">
            <Photo src={images.intro} alt="Interior de la clínica Ortega Dental" className="aspect-[3/4] md:max-w-md" />
            <div>
              <h2>Tu clínica en El Ejido</h2>
              <p className="mt-6 max-w-lg text-lg">En la calle Hermanos Lirola reunimos la odontología general y las distintas especialidades para el cuidado de tu boca.</p>
            </div>
          </div>
        </section>

        <section id="tratamientos" className="wrap py-20">
          <h2>Tratamientos</h2>
          {treatments.map(({ group, items }) => (
            <div key={group} className="mt-12 grid gap-6 border-t border-sand pt-8 md:grid-cols-[1fr_2fr]">
              <h3 className="text-2xl">{group}</h3>
              <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {items.map(([name, text]) => <li key={name}><h4 className="font-bold">{name}</h4><p className="mt-1">{text}</p></li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="bg-petrol py-20 text-paper">
          <div className="wrap grid items-center gap-12 md:grid-cols-[3fr_2fr]">
            <div>
              <h2>Manuel Ortega Buendía</h2>
              <p className="mt-6 max-w-md text-lg">Conoce a Manuel Ortega, el nombre detrás de Ortega Dental.</p>
            </div>
            <Photo src={images.doctor} alt="Manuel Ortega Buendía" className="aspect-[4/5]" />
          </div>
        </section>

        <section className="wrap py-20">
          <h2>Nuestras instalaciones</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {images.gallery.map((src, i) => (
              <a key={src} href={src} aria-label={`Ampliar fotografía ${i + 1}`} className={i % 3 === 0 ? "md:col-span-2" : ""}>
                <Photo src={src} alt={`Fotografía ${i + 1} de Ortega Dental`} className="h-72" />
              </a>
            ))}
          </div>
        </section>

        <section id="contacto" className="bg-mist py-20">
          <div className="wrap grid gap-12 md:grid-cols-2">
            <div>
              <h2>Contacto y ubicación</h2>
              <address className="mt-6 space-y-3 text-lg not-italic">
                <p>{clinic.street}<br />{clinic.city}</p>
                <p>Teléfono: <a className="link" href={tel(clinic.landline)}>{clinic.landline}</a><br />
                  Móvil: <a className="link" href={tel(clinic.mobile)}>{clinic.mobile}</a><br />
                  <a className="link" href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
                <p>{clinic.hours}</p>
              </address>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className="btn" href={tel(clinic.landline)}>Llamar</a>
                <a className="btn" href={`mailto:${clinic.email}`}>Enviar email</a>
                <a className="btn" href={clinic.maps} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
              </div>
            </div>
            <iframe title="Mapa de Ortega Dental" src={clinic.embed} loading="lazy" className="h-96 w-full border-0" />
          </div>
        </section>
      </main>
      <footer className="wrap grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-4">
        <p><strong>{clinic.name}</strong><br />{clinic.street}<br />{clinic.city}<br />{clinic.landline}</p>
        <nav aria-label="Pie"><Links list={nav} /></nav>
        <Links list={social} />
        <Links list={legal} />
      </footer>
    </>
  );
}
