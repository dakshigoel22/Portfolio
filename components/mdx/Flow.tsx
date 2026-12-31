// A left-to-right diagram. Steps are one string split by "|" because MDX expressions are turned off.
export function Flow({ steps }: { steps: string }) {
  return (
    <div className="flow reveal">
      {steps.split("|").map((s, i) => (
        <div className="step" key={s}>
          {i > 0 && <i aria-hidden />}
          <div className="card">{s}</div>
        </div>
      ))}
    </div>
  );
}
