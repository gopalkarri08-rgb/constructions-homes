/** A small table inside a guide: { caption, head: [..], rows: [[..]] }. The first cell names the row. */
export default function GuideTable({ table }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-base text-cream">
        <caption className="mb-3 text-left text-sm text-cream-dim">{table.caption}</caption>
        <thead>
          <tr className="border-b border-line">
            {table.head.map((label) => (
              <th key={label} scope="col" className="py-2 pr-4 align-bottom font-semibold">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 align-top font-semibold">{name}</th>
              {cells.map((cell, index) => (
                <td key={index} className="py-3 pr-4 align-top leading-6">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
