import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6">
      <div className="bg-white p-8 rounded-2xl border border-gray-200 flex flex-col items-center gap-6 w-full max-w-sm">
        <h1 className="text-xl font-semibold text-gray-800">
          Хичээл 32: Multi-step Form
        </h1>

        <div className="flex flex-col gap-3 w-full">
          <Link
            href="/register"
            className="h-12 w-full bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-xl flex justify-center items-center transition-colors"
          >
            Pinecone-Register
          </Link>

          <Link
            href="/pinetour"
            className="h-12 w-full bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-xl flex justify-center items-center transition-colors"
          >
            PineTour
          </Link>
        </div>
      </div>
    </div>
  );
}
