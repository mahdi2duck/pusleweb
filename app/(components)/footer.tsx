export default function Footer() {
  return (
    <footer className="mt-20 py-12 bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <p className="mb-4">&copy; {new Date().getFullYear()} pusleWEB. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white">Twitter</a>
          <a href="#" className="hover:text-white">LinkedIn</a>
          <a href="#" className="hover:text-white">GitHub</a>
          <a href="#" className="hover:text-white">RSS</a>
        </div>
      </div>
    </footer>
  )
}
