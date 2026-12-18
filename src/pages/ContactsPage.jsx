export default function ContactsPage() {
  return (
    <section className="page-shell narrow">
      <span className="eyebrow">CONTACTS</span>
      <h1 className="page-title">Контакты</h1>
      <p className="page-description">
        Учебный проект MovieBox. Свяжитесь с нами по любым вопросам.
      </p>

      <div className="contact-card">
        <div>
          <span>EMAIL</span>
          <strong>hello@moviebox.example</strong>
        </div>
        <div>
          <span>TELEGRAM</span>
          <strong>@moviebox_app</strong>
        </div>
        <div>
          <span>ГОРОД</span>
          <strong>Москва</strong>
        </div>
      </div>
    </section>
  )
}
