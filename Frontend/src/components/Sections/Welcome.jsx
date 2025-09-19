import { useGetWelcomeQuery } from "../../app/ApiSlice";

export default function Welcome({ welcome }) {

    const { data, isLoading, isSuccess, error } = useGetWelcomeQuery();
    
      if (isLoading) {
        return <p className="text-center py-4">Loading Welcome Section...</p>;
      }
    
      if (error) {
        return <p className="text-center py-4 text-red-500">Failed to load Welcome Section</p>;
      }
  
      const heading = data?.welcomeData[0]?.heading;
      const subheading = data?.welcomeData[0]?.subHeading;
      const description = data?.welcomeData[0]?.description;
      const buttonText = data?.welcomeData[0]?.buttonText;
      const buttonLink = data?.welcomeData[0]?.buttonLink;
      const image = data?.welcomeData[0]?.image;

  return (
    <section id="welcome" className="w-full h-[90vh] border-b border-gray-300 flex flex-col md:flex-row items-center justify-between bg-[#f4f4f4] px-6 md:px-12">
      {/* Text Content */}
      <div className="welcome-content w-full md:w-1/2 h-[70%] mb-8 md:mb-0 relative">
        <h2 className="text-[#333] font-bold text-[38px] relative inline-block">
          {heading}
        </h2>
        <h3 className="text-[20px] leading-[30px] font-['Lora'] italic text-[#575656] mt-2">
          {subheading}
        </h3>
        <p className="mt-5 text-gray-600 tracking-wide">
          {description}
        </p>
        <a href={buttonLink}>
          <button className="welcome-btn relative overflow-hidden bg-[#f195b2] text-white rounded-[22px] px-8 py-2 mt-6 font-['Open Sans'] font-semibold text-[17px] hover:bg-[#f3759d] hover:cursor-pointer transition">
            {buttonText}
          </button>
        </a>
      </div>

      {/* Image */}
      <div className="welcome-img w-full md:w-1/2 flex justify-center md:justify-end">
        <img
        src={
                  image?.startsWith("/uploads")
                    ? `http://localhost:3000${image}` // backend uploaded image
                    : image // React frontend local image
                }
          
          alt="Welcome"
          className="w-full max-w-md rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}
