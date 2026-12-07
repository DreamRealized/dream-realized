export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} DreamRealized Tech LLC. All rights reserved.
        </p>
        <nav className="flex items-center gap-6 text-sm">
          <a href="/privacy" className="text-gray-500 hover:text-white transition-colors">Privacy</a>
          <a href="/terms" className="text-gray-500 hover:text-white transition-colors">Terms</a>
          <a href="/data-deletion" className="text-gray-500 hover:text-white transition-colors">Data Deletion</a>
        </nav>
      </div>
    </footer>
  )
}
