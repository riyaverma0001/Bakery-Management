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
  useAddSpecialRecipeDataMutation, // ✅ import mutation
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const SpecialRecipeForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addSpecialRecipeData, { isLoading }] = useAddSpecialRecipeDataMutation(); // ✅ RTK mutation hook

  const form = useForm({
    initialValues: {
      heading: "",
      description: "",
      buttonText: "",
      buttonLink: "",
      image: null,
      backgroundImage: null,
    },
  });

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("heading", values.heading);
      formData.append("description", values.description);
      formData.append("buttonText", values.buttonText);
      formData.append("buttonLink", values.buttonLink);

      if (values.image) {
        formData.append("image", values.image); // file object
      }
      if (values.backgroundImage) {
        formData.append("backgroundImage", values.backgroundImage); // file object
      }

      const result = await addSpecialRecipeData(formData).unwrap(); // ✅ send to backend
      console.log("Special Recipe saved:", result);
      toast.success("Special Recipe saved successfully!")
    } catch (err) {
      console.error("Error saving special recipe:", err);
      toast.error("Error saving special recipe")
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
          <Sidebar navlinks={navlinks} activePath="/specialRecipeForm" />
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
            Special Recipe Form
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
              placeholder="Delicious Chocolate Cake"
              {...form.getInputProps("heading")}
            />

            <Textarea
              label="Description"
              placeholder="A rich and creamy chocolate cake recipe..."
              {...form.getInputProps("description")}
            />

            <TextInput
              label="Button Text"
              placeholder="View Recipe"
              {...form.getInputProps("buttonText")}
            />

            <TextInput
              label="Button Link"
              placeholder="/recipe/chocolate-cake"
              {...form.getInputProps("buttonLink")}
            />

            <FileInput
              label="Image"
              placeholder="Choose image file"
              accept="image/*"
              value={form.values.image}
              onChange={(file) => form.setFieldValue("image", file)}
            />

            <FileInput
              label="Background Image"
              placeholder="Choose background image"
              accept="image/*"
              value={form.values.backgroundImage}
              onChange={(file) => form.setFieldValue("backgroundImage", file)}
            />

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Special Recipe"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
