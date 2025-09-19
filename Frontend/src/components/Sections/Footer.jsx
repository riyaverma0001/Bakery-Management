import { useGetFooterQuery } from "../../app/ApiSlice";

export default function Footer() {
  const { data, isLoading, error } = useGetFooterQuery();

  if (isLoading) {
    return <p className="text-center py-4 text-gray-500">Loading footer...</p>;
  }

  if (error) {
    return <p className="text-center py-4 text-red-500">Failed to load footer</p>;
  }

  const footer = data?.footerData[0];

  if (!footer) {
    return <p className="text-center py-4 text-gray-500">No footer data available</p>;
  }

  return (
    <footer className="border-t border-gray-700 py-4 px-6 md:px-12 bg-[#303339] flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
      {/* Left Text */}
      <div>{footer.leftText}</div>

      {/* Right Text + Links */}
      <div className="flex flex-wrap items-center gap-2 mt-2 md:mt-0">
        <span>{footer.rightText}</span>
        {footer.links?.map((link, index) => (
          <a
            key={index}
            href={link.link}
            className="text-pink-400 hover:underline ml-2"
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
