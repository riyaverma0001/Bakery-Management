import { useGetServicesQuery } from "../../app/ApiSlice";

export default function Services() {
  const { data, isLoading, isSuccess, error } = useGetServicesQuery();

  if (isLoading) {
    return <p className="text-center py-4">Loading service section...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">Failed to load service</p>
    );
  }

  const services = data?.serviceData;

  return (
    <section id="services" className="py-12 px-6 md:px-12 bg-[#f195b2]">
      <h2 className="text-4xl font-bold text-white text-center mb-12">
        Main Services We Provide
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services?.map((service, index) => (
          <div
            key={index}
            className="service-card rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
          >
            <div className="service-img mb-4">
              {/* <img
                src={service.image}
                alt={service.title}
                className="w-20 h-20 object-contain"
              /> */}
              <img
                src={
                  service.image?.startsWith("/uploads")
                    ? `http://localhost:3000${service.image}` // backend uploaded image
                    : service.image // React frontend local image
                }
                alt={service.title}
                className="w-20 h-20 object-contain"
              />
            </div>
            <div className="service-content">
              <h3 className="text-xl font-semibold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-white text-[17px]">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
