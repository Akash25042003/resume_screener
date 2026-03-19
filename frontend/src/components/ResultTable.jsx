function ResultTable({ results }) {

  if (!results) return null;

  const sorted = [...results].sort((a, b) => b.score - a.score);

  return (
    <table className="w-full mt-6 border">

      <thead className="bg-gray-200">
        <tr>
          <th className="p-2 border">Candidate</th>
          <th className="p-2 border">Score</th>
        </tr>
      </thead>

      <tbody>
        {sorted.map((r, i) => (
          <tr key={i}>
            <td className="p-2 border">{r.name}</td>
            <td className="p-2 border">{r.score}%</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default ResultTable;