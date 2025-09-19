/* src/components/Sidebar.jsx */
export const Sidebar = ({ navlinks, activePath }) => {
  return (
    <aside className="w-58 bg-white border-r border-gray-200 flex flex-col p-6">
      {/* Logo */}
      <div className="mb-8">
        <img src="/images/logo/cakecious.png" alt="Logo" className="w-36" />
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {navlinks?.map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            className={`px-4 py-2 rounded-lg ${
              activePath === link.href
                ? "bg-[#f195b2] text-white font-medium"
                : "hover:bg-[#ef6e96] hover:text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
};
