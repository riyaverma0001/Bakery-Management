import { useGetClientsQuery } from "../../app/ApiSlice";

export default function Client() {
  const { data, isLoading, error } = useGetClientsQuery();

  if (isLoading) {
    return <p className="text-center py-4">Loading Clients data...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">Failed to load clients data</p>
    );
  }

  const sectionHeading = data?.clientData?.[0]?.sectionHeading;
  const clients = data?.clientData?.[0]?.clients; // clients array is inside the first object

  if (!clients || clients.length === 0) {
    return <p className="text-center py-8">No client feedback available</p>;
  }

  return (
    <div id="clients" className="client-says w-full min-h-[70vh] bg-[#62c3e7] flex flex-col px-6 md:px-12 py-12">
      {/* Section Heading */}
      <h3 className="text-white font-poppins font-bold text-3xl md:text-[38px] text-center mb-12">
        {sectionHeading}
      </h3>

      {/* Clients List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {clients.map((client, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start bg-[#4aa9c9] p-6 rounded-lg shadow-lg"
          >
            {/* Client Image + Quote */}
            <div className="client-img flex flex-col items-center w-full md:w-1/4 relative">
              <img
              src={
                  client.image?.startsWith("/uploads")
                    ? `http://localhost:3000${client.image}` // backend uploaded image
                    : client.image // React frontend local image
                }
                
                alt={client.clientName}
                className="h-[100px] w-[100px] object-cover rounded-full"
              />
              <h3 className="text-white font-sans text-[100px] leading-[80px] mt-2">
                “
              </h3>
            </div>

            {/* Client Content */}
            <div className="client-content w-full md:w-3/4 mt-6 md:mt-0 md:ml-6">
              <p className="text-white text-lg md:text-[20px] leading-[28px] tracking-wide font-lora italic">
                {client.feedback}
              </p>
              <h5 className="text-white text-base md:text-[18px] leading-[28px] tracking-wide font-lora italic pt-4">
                - {client.clientName}, {client.designation}
              </h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
