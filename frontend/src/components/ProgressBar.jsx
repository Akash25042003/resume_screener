function ProgressBar({ loading }) {

  if (!loading) return null;

  return (
    <div className="mt-6">

      <p className="mb-2">Processing resume...</p>

      <div className="w-full bg-gray-200 rounded">

        <div className="bg-blue-500 text-xs leading-none py-2 text-center text-white w-3/4">
          Processing
        </div>

      </div>

    </div>
  );
}

export default ProgressBar;