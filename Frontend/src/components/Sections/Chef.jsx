import { useGetChefsQuery } from "../../app/ApiSlice";

export default function Chef() {

  const { data, isLoading, error } = useGetChefsQuery();
  
    if (isLoading) {
      return <p className="text-center py-4">Loading Chefs data...</p>;
    }
  
    if (error) {
      return (
        <p className="text-center py-4 text-red-500">Failed to load chefs data</p>
      );
    }

    
    const sectionheading = data?.chefData[0]?.sectionHeading
    const sectiondescription = data?.chefData[0]?.sectionDescription
    const chefs = data?.chefData[0]?.chefs

  // if (!chefSection) {
  //   return <p className="text-center py-8">No chef data available</p>;
  // }

  return (
    <section id="chefs" className="chef flex flex-col md:flex-row items-center md:items-start justify-evenly w-full bg-gray-100 py-16 px-6 md:px-12">
      {/* Section Heading & Description */}
      <div className="chef-content w-full md:w-1/4 mb-10 md:mb-0 text-center md:text-left">
        <h3 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800">
          {sectionheading}
        </h3>
        <p className="mt-4 text-base md:text-lg font-open-sans text-gray-600 text-[17px]">
          {sectiondescription}
        </p>
      </div>

      {/* Chefs */}
      <div className="flex flex-wrap justify-center gap-8 w-full md:w-3/4">
        {chefs && chefs.length > 0 ? (
          chefs?.map((chef, index) => (
            <div
              key={index}
              className="chef-img flex flex-col items-center w-full sm:w-[45%] md:w-[30%] bg-white rounded-lg shadow-md p-4"
            >
              <div className="chef-img-box w-full h-60 overflow-hidden relative mb-4 group rounded-md">
                <img
                  src={
                  chef.image?.startsWith("/uploads")
                    ? `http://localhost:3000${chef.image}` // backend uploaded image
                    : chef.image // React frontend local image
                }
                  
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#62c3e7]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="chef-img-content text-center">
                <h4 className="text-lg font-bold font-poppins text-gray-800">{chef.name}</h4>
                <h5 className="text-sm italic font-lora text-gray-600 text-[17px]">{chef.designation}</h5>
              </div>
            </div>
          ))
        ) : (
          <p>No chefs available</p>
        )}
      </div>
    </section>
  );
}
