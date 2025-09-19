import { useGetContactsQuery } from "../../app/ApiSlice";

export default function Contact() {
  const { data, isLoading, error } = useGetContactsQuery();

  if (isLoading) {
    return <p className="text-center py-8 text-gray-400">Loading contact info...</p>;
  }

  if (error) {
    return <p className="text-center py-8 text-red-500">Failed to load contact info</p>;
  }

  const contact = data?.contactData[0];

  if (!contact) {
    return <p className="text-center py-8 text-gray-400">No contact data available</p>;
  }

  return (
    <section id="contacts" className="bg-[#303339] text-gray-400 py-12 md:py-16 px-6 md:px-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        {/* About & Social */}
        <div>
          <p className="text-[17px] leading-6 font-open-sans">{contact.aboutText}</p>
          <div className="flex gap-4 mt-6">
            {contact.socialIcons?.map((icon, index) => (
              <a
                key={index}
                href={icon.link}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-500 rounded-full p-1 hover:border-pink-400"
              >
                <img
                  src={
                  icon.image?.startsWith("/uploads")
                    ? `http://localhost:3000${icon.image}` // backend uploaded image
                    : icon.image // React frontend local image
                }

                  alt={icon.platform}
                  className="w-7 h-7 rounded-full"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-poppins font-bold text-lg mb-4">
            Quick Links
          </h3>
          <ul>
            {contact.quickLinks?.map((link, index) => (
              <li key={index} className="mb-2">
                <a
                  href={link.link}
                  className="text-[17px] hover:text-pink-400 transition"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Work Times */}
        <div>
          <h3 className="text-white font-poppins font-bold text-lg mb-4">
            Work Times
          </h3>
          <ul>
            {contact.workTimes?.map((time, index) => (
              <li key={index} className="text-[17px] mb-1">
                {time.day} : {time.time}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-poppins font-bold text-lg mb-4">
            Contact Info
          </h3>
          <ul>
            <li className="text-lg font-semibold mb-2">{contact.contactInfo.phone}</li>
            <li className="text-[17px] mb-1">{contact.contactInfo.storeName}</li>
            <li className="text-[17px] mb-1">{contact.contactInfo.address}</li>
            <li className="text-[17px]">{contact.contactInfo.email}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
