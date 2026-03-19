export default function StatCard({ title, value, change }) {
  return (
    <div className="bg-white p-6 rounded-xl border flex justify-between">

      <div>
        <p className="text-gray-500">{title}</p>
        <h2 className="text-3xl font-bold">{value}</h2>
        <p className="text-green-600 text-sm">{change}</p>
      </div>

      <div className="w-12 h-12 bg-blue-500 rounded-lg"></div>

    </div>
  );
}