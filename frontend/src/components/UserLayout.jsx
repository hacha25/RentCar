import Navbar from "./Navbar";

export default function UserLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="p-6">{children}</div>
    </>
  );
}
