import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddHeroMutation } from "../../../app/ApiSlice"; // import your mutation
import toast from "react-hot-toast";

export const HeroForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const form = useForm({
    initialValues: {
      title: "",
      subtitle: "",
      buttonText: "",
      buttonLink: "",
      backgroundImage: null,
    },
  });

  // RTK mutation hook
  const [addHero, { isLoading }] = useAddHeroMutation();

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("subtitle", values.subtitle);
      formData.append("buttonText", values.buttonText);
      formData.append("buttonLink", values.buttonLink);

      if (values.backgroundImage) {
        formData.append("backgroundImage", values.backgroundImage);
      }

      // Call mutation
      const result = await addHero(formData).unwrap();
      console.log("✅ Hero section saved:", result);
      toast.success("Hero section saved successfully!");
    } catch (error) {
      console.error("❌ Error saving hero section:", error);
      toast.error("Failed to save hero section");
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        {/* Mobile close button */}
        <div className="flex justify-end p-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <img src="/images/newicons/cross.png" alt="Close" className="w-6 h-6" />
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/heroForm" />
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

        <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-pink-100 to-pink-50">
          <Title order={2} mb="lg" className="text-[#d6336c]">
            Hero Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput label="Title" placeholder="Hero Title" {...form.getInputProps("title")} />
            <TextInput label="Subtitle" placeholder="Hero Subtitle" {...form.getInputProps("subtitle")} />
            <TextInput label="Button Text" placeholder="Click Here" {...form.getInputProps("buttonText")} />
            <TextInput label="Button Link" placeholder="/get-started" {...form.getInputProps("buttonLink")} />

            <FileInput
              label="Background Image"
              placeholder="Choose image file"
              accept="image/*"
              value={form.values.backgroundImage}
              onChange={(file) => form.setFieldValue("backgroundImage", file)}
            />

            <Divider my="lg" />
            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                Save Hero Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};