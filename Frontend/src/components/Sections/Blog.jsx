import { useGetBlogsQuery } from "../../app/ApiSlice";

export default function Blog() {
  const { data, isLoading, error } = useGetBlogsQuery();

  if (isLoading) {
    return <p className="text-center py-4">Loading Blogs data...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">Failed to load blogs data</p>
    );
  }

  const sectionheading = data?.blogData?.[0]?.sectionHeading;
  const sectionsubheading = data?.blogData?.[0]?.sectionSubheading;
  const bgText = data?.blogData?.[0]?.bgText;
  const bgImage = data?.blogData?.[0]?.bgImage;
  const blogs = data?.blogData?.[0]?.blogs;

  if (!blogs || blogs.length === 0) {
    return <p className="text-center py-8">No blogs available</p>;
  }

  return (
    <div id="blog" className="blogs w-full py-12 px-6 md:px-12">
      {/* Blog Content */}
      <div className="w-full max-w-6xl mx-auto text-center md:text-left mb-10">
        <h3 className="text-[#333] font-poppins font-bold text-3xl md:text-[38px]">
          {sectionheading}
        </h3>
        <h5 className="text-lg md:text-[20px] font-lora text-[#555] italic mt-3 leading-[30px]">
          {sectionsubheading}
        </h5>
      </div>

      {/* Blog Grid */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Background Image */}
        {bgImage && (
          <div
            className="w-full min-h-[250px] md:min-h-[400px] bg-cover bg-center flex items-end rounded-lg shadow-md"
            style={{ backgroundImage: `url(${bgImage?.startsWith("/uploads")
                    ? `http://localhost:3000${bgImage}` // backend uploaded image
                    : bgImage})` }}
          >
            {/* src={
                  blog.image?.startsWith("/uploads")
                    ? `http://localhost:3000${blog.image}` // backend uploaded image
                    : blog.image // React frontend local image
                } */}
            <p className="text-[18px] md:text-[22px] text-white font-poppins font-bold mb-6 ml-4">
              {bgText}
            </p>
          </div>
        )}

        {/* Blog Cards */}
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden"
          >
            {/* Image */}
            {blog.image && (
              <div>
                <img
                src={
                  blog.image?.startsWith("/uploads")
                    ? `http://localhost:3000${blog.image}` // backend uploaded image
                    : blog.image // React frontend local image
                }
                  
                  alt={blog.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className="flex-1 w-full p-4">
              <h5 className="text-[13px] md:text-sm text-[#242424] font-open-sans mt-2">
                {blog.subtitle}
              </h5>
              <h4 className="text-lg md:text-[22px] font-poppins font-bold text-[#242424] mb-2">
                {blog.title}
              </h4>
              <p className="text-[17px] md:text-[17px] text-[#545454] font-open-sans leading-relaxed">
                {blog.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
