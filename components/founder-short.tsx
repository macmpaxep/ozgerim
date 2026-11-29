import Image from "next/image";
import { person } from "@/lib/data";

// Короткая версия блока о президенте — для страницы книги
export function FounderShort() {
  return (
    <section className="section">
      <div className="wrap fshort">
        <div className="photo fshort__photo">
          <Image
            src={person.photo}
            width={900}
            height={1125}
            alt={`${person.name}, президент Özgerim Holding`}
            sizes="(max-width: 860px) 60vw, 320px"
          />
        </div>
        <div className="fshort__text">
          <p className="small">Об авторе</p>
          <h2 className="h2" style={{ marginTop: 8 }}>
            {person.name}
          </h2>
          <ul className="roles small">
            {person.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="body" style={{ marginTop: 24 }}>
            Президент холдинга Özgerim Holding и венчурный инвестор. Под его руководством холдинг
            объединяет шесть направлений: хедж-фонды, венчурные инвестиции, недвижимость,
            строительство, благотворительность и издание книг.
          </p>
        </div>
      </div>
    </section>
  );
}
