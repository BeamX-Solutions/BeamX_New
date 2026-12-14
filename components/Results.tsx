// Before/after results for a case study: one ruled table, the "after" column
// in mono so the numbers line up and read as measurements.
export function Results({ rows }: { rows: [measure: string, before: string, after: string][] }) {
  return (
    <div className="results">
      <table>
        <thead>
          <tr><th scope="col">Measure</th><th scope="col">Before</th><th scope="col">After</th></tr>
        </thead>
        <tbody>
          {rows.map(([m, b, a]) => (
            <tr key={m}><td>{m}</td><td>{b}</td><td className="after">{a}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
