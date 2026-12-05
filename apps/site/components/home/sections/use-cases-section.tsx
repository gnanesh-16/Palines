import { USE_CASES } from "../palines-data";

export const UseCasesSection = () => (
  <section className="uc" id="usecases" aria-labelledby="usecases-heading">
    <div className="ucl">
      <h2 id="usecases-heading">Whatever you need handled, just ask.</h2>
      <p className="intro2">Give Palines the task, and it gets on with it.</p>
    </div>
    <ol>
      {USE_CASES.map((item) => (
        <li key={item.number}>
          <span className="n">{item.number}</span>
          <div>
            <b>{item.title}</b>
            <p>{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);
