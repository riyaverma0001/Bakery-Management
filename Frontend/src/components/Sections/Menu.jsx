import { useGetMenuQuery } from "../../app/ApiSlice";

export default function Menu() {
  // if (!menuSection) {
  //   return <p className="text-center py-8">No menu available</p>;
  // }

  const { data, isLoading, isSuccess, error } = useGetMenuQuery();
    
      if (isLoading) {
        return <p className="text-center py-4">Loading Menu Section...</p>;
      }
    
      if (error) {
        return <p className="text-center py-4 text-red-500">Failed to load Menu</p>;
      }
      
      // console.log(data)

      const heading = data?.menuData[0]?.heading
      const subheading = data?.menuData[0]?.subheading
      // const items = data?.menuData[0]?.items
      const menuLeft = data?.menuData?.[0]?.items?.filter(item => item.section === "left");
      const menuRight = data?.menuData?.[0]?.items?.filter(item => item.section === "right");
  return (
    <div id="menu"
      className="menu w-[96.7%] min-h-[80vh] relative px-5 py-16"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6)),
          url('/images/new/menu-left.png'),
          url('/images/new/menu-right.png')
        `,
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
        backgroundPosition: "center, left center, right center",
        backgroundSize: "cover, auto 80%, auto 80%",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div className="menu-header text-center md:text-left mb-12">
        <h2 className="text-[#333] font-poppins font-bold text-[38px] inline-block relative">
          {heading}
        </h2>
        <p className="text-[20px] font-lora italic text-[#555] mt-2 leading-[30px]">
          {subheading}
        </p>
      </div>

      {/* Menu Items */}
      <div className="menu-items flex flex-col md:flex-row items-start justify-evenly gap-8">
        {/* Left Menu */}
        <div className="menu-left w-full md:w-2/5">
          {menuLeft &&
            menuLeft?.map((item, index) => (
              <div key={index} className="menu-item py-5 border-b border-gray-300">
                <h4 className="text-[20px] font-poppins font-bold text-[#242424] mb-2">
                  {item.name}
                </h4>
                <p className="text-[17px] font-sans text-[#555]">
                  {item.description}
                  <span className="float-right text-[#e3764b] font-poppins font-bold">
                    ${item.price.toFixed(2)}
                  </span>
                </p>
              </div>
            ))}
        </div>

        {/* Right Menu */}
        <div className="menu-right w-full md:w-2/5">
          {menuRight &&
            menuRight?.map((item, index) => (
              <div key={index} className="menu-item py-5 border-b border-gray-300">
                <h4 className="text-[20px] font-poppins font-bold text-[#242424] mb-2">
                  {item.name}
                </h4>
                <p className="text-[16px] font-sans text-[#555]">
                  {item.description}
                  <span className="float-right text-[#e3764b] font-poppins font-bold">
                    ${item.price.toFixed(2)}
                  </span>
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}