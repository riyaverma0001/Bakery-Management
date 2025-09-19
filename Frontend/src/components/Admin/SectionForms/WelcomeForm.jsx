import { useState } from "react";
import {
  TextInput,
  Textarea,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useAddWelcomeMutation, // RTK mutation hook
} from "../../../app/ApiSlice";

export const WelcomeForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addWelcomeData, { isLoading }] = useAddWelcomeMutation();

  const form = useForm({
    initialValues: {
      heading: "",
      subHeading: "",
      description: "",
      buttonText: "",
      buttonLink: "",
      image: null,
    },
  });

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("heading", values.heading);
      formData.append("subHeading", values.subHeading);
      formData.append("description", values.description);
      formData.append("buttonText", values.buttonText);
      formData.append("buttonLink", values.buttonLink);

      if (values.image) {
        formData.append("image", values.image); // File object
      }

      const result = await addWelcomeData(formData).unwrap();
      console.log("Welcome section saved:", result);
    } catch (err) {
      console.error("Error saving welcome section:", err);
    }
  };

  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        <div className="flex justify-end p-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <img src="/images/newicons/cross.png" alt="Close" className="w-6 h-6" />
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/welcomeForm" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="md:hidden mb-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md bg-white shadow hover:bg-gray-100"
          >
            <img src="/images/newicons/menuIcon.png" alt="Menu" className="w-6 h-6" />
          </button>
        </div>

        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-pink-100 to-pink-50"
        >
          <Title order={2} mb="lg" className="text-[#d6336c]">
            Welcome Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput
              label="Heading"
              placeholder="Welcome to Our Bakery"
              {...form.getInputProps("heading")}
            />

            <TextInput
              label="Sub Heading"
              placeholder="Freshly Baked Every Day"
              {...form.getInputProps("subHeading")}
            />

            <Textarea
              label="Description"
              placeholder="We offer the finest baked goods made with love and care..."
              {...form.getInputProps("description")}
            />

            <TextInput
              label="Button Text"
              placeholder="Learn More"
              {...form.getInputProps("buttonText")}
            />

            <TextInput
              label="Button Link"
              placeholder="/about-us"
              {...form.getInputProps("buttonLink")}
            />

            <FileInput
              label="Image"
              placeholder="Choose image file"
              accept="image/*"
              value={form.values.image}
              onChange={(file) => form.setFieldValue("image", file)}
            />

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Welcome Section"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
