export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            INTELIFLOW CORE Demo - AI-Powered Adaptive Learning
          </div>
          <div className="text-sm text-gray-500">
            Built with Next.js · Tailwind CSS · Recharts
          </div>
        </div>
      </div>
    </footer>
  );
}
