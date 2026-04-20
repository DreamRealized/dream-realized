export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} DreamRealized Tech LLC. All rights reserved.
        </p>
        <p className="text-gray-600 text-sm">
          Empowering businesses with intelligent solutions.
        </p>
      </div>
    </footer>
  )
}
