import { useGetSpecialRecipeQuery } from "../../app/ApiSlice";

export default function SpecialRecipe({ special }) {

  const { data, isLoading, isSuccess, error } = useGetSpecialRecipeQuery();
  
    if (isLoading) {
      return <p className="text-center py-4">Loading special recipe section...</p>;
    }
  
    if (error) {
      return <p className="text-center py-4 text-red-500">Failed to special recipe section.</p>;
    }

    // console.log(data)
    const heading = data?.specialRecipeData[0]?.heading;
    const description = data?.specialRecipeData[0]?.description;
    const buttonText = data?.specialRecipeData[0]?.buttonText;
    const buttonLink = data?.specialRecipeData[0]?.buttonLink;
    const image = data?.specialRecipeData[0]?.image;
    const backgroundImage = data?.specialRecipeData[0]?.backgroundImage;

  return (
    <section id="specialRecipe"
      className="special flex items-center w-full h-[80vh]"
      style={{
        background: `url(${
    backgroundImage?.startsWith("/uploads")
      ? `http://localhost:3000${backgroundImage}` // backend uploaded image
      : backgroundImage // React frontend local image
  }) no-repeat center center`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Image */}
      <div className="special-img flex items-center justify-center h-[80%] w-[35%] ml-6 md:ml-12">
        <img
        src={
                  image?.startsWith("/uploads")
                    ? `http://localhost:3000${image}` // backend uploaded image
                    : image // React frontend local image
                }
          
          alt={heading}
          className="object-cover rounded-lg"
        />
      </div>

      {/* Divider */}
      <div className="hidden md:block border border-white h-[65%] mx-6"></div>

      {/* Content */}
      <div className="special-content text-white h-[70%] w-[65%] pr-8 md:pr-20 ml-6 md:ml-0 text-left">
        <h2 className="text-[48px] font-['Poppins'] font-bold mb-5">{heading}</h2>
        <p className="text-[20px] font-['Lora'] italic leading-[30px] mb-8 font-light">
          {description}
        </p>
        <button className="relative overflow-hidden bg-white text-black px-6 py-3 rounded-[20px] w-[200px] h-[50px] transition-colors duration-400 hover:text-pink-600 hover:cursor-pointer">
          {buttonText}
          <span className="absolute top-0 left-[-200%] w-[200%] h-full bg-gradient-to-r from-transparent via-black/60 to-transparent transition-all duration-600 ease-in-out hover:left-[100%]"></span>
        </button>
      </div>
    </section>
  );
}