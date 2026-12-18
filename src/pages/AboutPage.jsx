export default function AboutPage() {
  return (
    <section className="page-shell narrow">
      <span className="eyebrow">ABOUT</span>
      <h1 className="page-title">MovieBox</h1>
      <p className="page-description">
        Учебный React-проект: каталог фильмов с маршрутизацией на React Router.
      </p>

      <div className="info-card">
        <div><span>Фильмов</span><strong>6</strong></div>
        <div><span>Жанров</span><strong>4</strong></div>
        <div><span>Страниц</span><strong>7</strong></div>
      </div>

      <div className="contact-card" style={{ marginTop: 20 }}>
        <div>
          <span>СТЕК</span>
          <strong>React + Vite + React Router</strong>
        </div>
        <div>
          <span>ЦЕЛЬ</span>
          <strong>Практика маршрутов, useParams и useSearchParams</strong>
        </div>
      </div>
    </section>
  )
}
