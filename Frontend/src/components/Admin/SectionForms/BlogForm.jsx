import { useState } from "react";
import {
  TextInput,
  Textarea,
  FileInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddBlogDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const BlogForm = () => {
  const form = useForm({
    initialValues: {
      sectionHeading: "",
      sectionSubheading: "",
      bgText: "",
      bgImage: null,
    },
  });

  const [blogs, setBlogs] = useState([
    { title: "", subtitle: "", date: "", description: "", image: null },
  ]);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [addBlogData, { isLoading }] = useAddBlogDataMutation();

  const handleAddBlog = () => {
    setBlogs([
      ...blogs,
      { title: "", subtitle: "", date: "", description: "", image: null },
    ]);
  };

  const handleRemoveBlog = (index) => {
    setBlogs(blogs.filter((_, i) => i !== index));
  };

   const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("sectionHeading", values.sectionHeading);
    formData.append("sectionSubheading", values.sectionSubheading);
    formData.append("bgText", values.bgText);
    if (values.bgImage) formData.append("bgImage", values.bgImage);

    // Prepare blogs data without images
    const blogsData = blogs.map(({ title, subtitle, date, description }) => ({
      title,
      subtitle,
      date,
      description,
    }));
    formData.append("blogs", JSON.stringify(blogsData));

    // Append blog images separately
    blogs.forEach((blog, index) => {
      if (blog.image) formData.append(`blogImages[${index}]`, blog.image);
    });

    try {
      const result = await addBlogData(formData).unwrap();
      console.log("✅ Blog section saved:", result);
      toast.success("Blog section saved successfully!");
    } catch (error) {
      console.error("❌ Error saving blog section:", error);
      toast.error("Failed to save blog section");
    }
  };

  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  return (
    <div className="flex min-h-screen font-poppins bg-gray-50">
      {/* Sidebar (responsive) */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        {/* Close button (mobile only) */}
        <div className="flex justify-end p-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <img
              src="/images/newicons/cross.png"
              alt="Close"
              className="w-6 h-6"
            />
          </button>
        </div>

        {/* Scrollable nav */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/blogForm" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8">
        {/* Header with hamburger for mobile */}
        <div className="flex justify-between items-center mb-6 md:hidden">
          <button
            className="p-2 rounded bg-gray-200"
            onClick={() => setSidebarOpen(true)}
          >
            <img
              src="/images/newicons/menuIcon.png"
              alt="Menu"
              className="w-6 h-6"
            />
          </button>

          <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
            Blog Form
          </h2>
        </div>

        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-pink-100 to-pink-50"
        >
          <Title order={2} mb="lg" className="text-[#d6336c] text-center md:text-left">
            Blog Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
          >
            {/* Section Fields */}
            <TextInput
              label="Section Heading"
              placeholder="Latest Blog"
              {...form.getInputProps("sectionHeading")}
            />

            <TextInput
              label="Section Subheading"
              placeholder="An turn into your instructor your helper, your..."
              mt="sm"
              {...form.getInputProps("sectionSubheading")}
            />

            <Textarea
              label="Background Text"
              placeholder="Best ways to create an extraordinary cake"
              mt="sm"
              {...form.getInputProps("bgText")}
            />

            <FileInput
              label="Background Image"
              placeholder="Upload background image"
              accept="image/*"
              mt="sm"
              {...form.getInputProps("bgImage")}
            />

            <Divider my="md" label="Blogs" />

            {/* Blogs Dynamic Fields */}
            {blogs.map((blog, index) => (
              <div key={index} className="mb-4">
                <Group grow>
                  <TextInput
                    label="Title"
                    placeholder="Blog Title"
                    value={blog.title}
                    onChange={(e) => {
                      const updated = [...blogs];
                      updated[index].title = e.target.value;
                      setBlogs(updated);
                    }}
                  />
                  <TextInput
                    label="Subtitle"
                    placeholder="Subtitle"
                    value={blog.subtitle}
                    onChange={(e) => {
                      const updated = [...blogs];
                      updated[index].subtitle = e.target.value;
                      setBlogs(updated);
                    }}
                  />
                </Group>

                <TextInput
                  type="date"
                  label="Date"
                  mt="sm"
                  value={blog.date}
                  onChange={(e) => {
                    const updated = [...blogs];
                    updated[index].date = e.target.value;
                    setBlogs(updated);
                  }}
                />

                <Textarea
                  label="Description"
                  placeholder="Blog description..."
                  mt="sm"
                  value={blog.description}
                  onChange={(e) => {
                    const updated = [...blogs];
                    updated[index].description = e.target.value;
                    setBlogs(updated);
                  }}
                />

                <FileInput
                  label="Blog Image"
                  placeholder="Upload image"
                  accept="image/*"
                  mt="sm"
                  value={blog.image}
                  onChange={(file) => {
                    const updated = [...blogs];
                    updated[index].image = file;
                    setBlogs(updated);
                  }}
                />

                <Button
                  color="red"
                  variant="light"
                  mt="sm"
                  onClick={() => handleRemoveBlog(index)}
                >
                  Remove Blog
                </Button>

                <Divider my="sm" />
              </div>
            ))}

            <Button variant="filled" color="pink" onClick={handleAddBlog}>
              + Add Blog
            </Button>

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink">
                Save Blog Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
