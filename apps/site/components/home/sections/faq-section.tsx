import { FAQS } from "../palines-data";

export const FaqSection = () => (
  <section className="narrow" aria-labelledby="faq-heading">
    <h2 id="faq-heading">FAQs</h2>
    {FAQS.map((item) => (
      <details key={item.question}>
        <summary>{item.question}</summary>
        <p>{item.answer}</p>
      </details>
    ))}
  </section>
);
