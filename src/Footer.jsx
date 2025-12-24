export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-gray-400 flex flex-col md:flex-row justify-between">
        <div>© {new Date().getFullYear()} ALA Motors — All rights reserved</div>
        <div className="mt-3 md:mt-0">
          Made with passion • Luxury & Performance
        </div>
      </div>
    </footer>
  );
}
