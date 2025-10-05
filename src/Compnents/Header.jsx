








import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Download, Eye, FileText } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleViewResume = () => setShowPdfViewer(true);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/ajayresume.pdf";
    link.download = "ajayresume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-lg shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand */}
            <div className="flex-shrink-0 text-xl font-bold text-gray-800">
  <span className="text-blue-600">
    <Link href="/">Ajay</Link>
  </span>{" /"}
  Portfolio
</div>

            {/* Desktop nav */}
            <div className="hidden md:flex space-x-8 items-center">
              {["/", "/Skills", "/Project", "/About", "/ContactMe"].map((path, i) => (
                <NavLink
                  key={i}
                  to={path}
                  className={({ isActive }) =>
                    `text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium ${isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : ""}`
                  }
                >
                  {["Home", "Skills", "Projects", "About", "Contact"][i]}
                </NavLink>
              ))}

              <div className="flex space-x-2 border-l border-gray-300 pl-4 ml-4">
                <button
                  onClick={handleViewResume}
                  className="flex items-center space-x-1 text-sm font-medium px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  <Eye size={16} />
                  <span>View</span>
                </button>
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center space-x-1 text-sm font-medium px-3 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition"
                >
                  <Download size={16} />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Mobile button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-600 p-2">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-lg border-t border-gray-200 shadow">
            <div className="flex flex-col p-4 space-y-2">
              {["/", "/Skills", "/Project", "/About", "/ContactMe"].map((path, i) => (
                <NavLink
                  key={i}
                  to={path}
                  onClick={toggleMenu}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium ${isActive ? "bg-blue-50 text-blue-600" : ""}`
                  }
                >
                  {["Home", "Skills", "Projects", "About", "Contact"][i]}
                </NavLink>
              ))}

              <div className="flex space-x-2 mt-2">
                <button
                  onClick={() => {
                    handleViewResume();
                    toggleMenu();
                  }}
                  className="flex-1 flex justify-center items-center space-x-1 text-sm px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  <Eye size={16} />
                  <span>View</span>
                </button>
                <button
                  onClick={() => {
                    handleDownloadResume();
                    toggleMenu();
                  }}
                  className="flex-1 flex justify-center items-center space-x-1 text-sm px-3 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition"
                >
                  <Download size={16} />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* PDF viewer modal */}
      {showPdfViewer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-3 border-b">
              <h3 className="flex items-center text-gray-800 font-semibold">
                <FileText size={20} className="mr-2" /> Resume - Ajay
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center space-x-1 bg-gray-700 text-white px-2 py-1 text-xs rounded hover:bg-gray-800 transition"
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>
                <button
                  onClick={() => setShowPdfViewer(false)}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <div className="bg-gray-100 h-96 flex items-center justify-center rounded">
                <div className="text-center">
                  <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600">PDF Viewer placeholder</p>
                  <p className="text-xs text-gray-500 mt-2">npm install react-pdf pdfjs-dist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
