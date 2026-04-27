import Navbar from "./Navbar";
import Footer from "./Footer";

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
