
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <div className="arabic">نكاح الإسلام العالمي</div>
          <h1>NIKAH AL-ISLAM GLOBAL</h1>
          <p>«النكاح على منهج الإسلام»</p>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <h2>Gina al’umma cikin gaskiya, aminci da mutunta juna.</h2>
          <p>
            Farkon website ɗinmu ne, an tsara shi domin Android phone,
            tablet da kwamfuta.
          </p>
          <div className="actions">
            <Link className="btn" href="/signup">Ƙirƙiri asusu</Link>
            <Link className="btn secondary" href="/login">Shiga asusu</Link>
          </div>
        </section>

        <div className="grid">
          <section className="card">
            <h3>Tsaro da sirri</h3>
            <p>Kariyar bayanai da izinin shiga.</p>
          </section>
          <section className="card">
            <h3>Yarda da juna</h3>
            <p>Mutunta yardar kowane mutum.</p>
          </section>
          <section className="card">
            <h3>Harsuna</h3>
            <p>Hausa da Larabci.</p>
          </section>
        </div>

        <p className="notice">
          <b>Sharadin shekaru:</b> An tsara sabis ga manya 18+ kawai.
          Kafin ƙaddamarwa sai an kammala tantance shekaru mai inganci,
          kariyar masu amfani da duba dokoki.
        </p>

        <p className="muted">
          Source code ne; ba a haɗa database ko wallafa shi a intanet ba tukuna.
        </p>
      </main>
    </>
  );
}
