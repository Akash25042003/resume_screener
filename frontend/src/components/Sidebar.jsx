export default function Sidebar({ open }) {
  if (!open) return null;

  return (
    <div className="w-64 bg-white border-r h-full p-6">

      <div className="space-y-4">

        <div className="bg-black text-white p-3 rounded-lg">
          Dashboard
        </div>

        <div className="p-3 hover:bg-gray-100 rounded-lg">
          Job Postings
        </div>

        <div className="p-3 hover:bg-gray-100 rounded-lg">
          All Applicants
        </div>

        <div className="p-3 hover:bg-gray-100 rounded-lg">
          Reports
        </div>

        <div className="p-3 hover:bg-gray-100 rounded-lg">
          Settings
        </div>

      </div>

    </div>
  );
}