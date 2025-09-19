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
import { useGetAdminDashboardDataQuery, useAddServiceMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ServiceForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addService, { isLoading }] = useAddServiceMutation(); // RTK mutation hook

  const form = useForm({
    initialValues: {
      title: "",
      description: "",
      image: null,
    },
  });

//    const handleSubmit = async (values) => {
//   try {
//     const formData = new FormData();
//     formData.append("title", values.title);
//     formData.append("description", values.description);
//     if (values.image) {
//       formData.append("image", values.image); // File object
//     }

//     const result = await addService(formData).unwrap(); // store response
//     console.log("Service saved:", result);
//   } catch (err) {
//     console.error("Error saving service:", err);
//   }
// };

const handleSubmit = async (values) => {
  try {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("description", values.description);
    if (values.image) {
      formData.append("image", values.image); // File object
    }

    const result = await addService(formData).unwrap(); // RTK mutation
    console.log("Service saved:", result);
    toast.success('service saved successfully!')
  } catch (err) {
    console.error("Error saving service:", err);
    toast.error('error saving service')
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
          <Sidebar navlinks={navlinks} activePath="/serviceForm" />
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
            Service Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput
              label="Title"
              placeholder="Service Title"
              {...form.getInputProps("title")}
            />

            <Textarea
              label="Description"
              placeholder="Describe the service..."
              mt="sm"
              {...form.getInputProps("description")}
            />

            <FileInput
              label="Service Image"
              placeholder="Choose image file"
              accept="image/*"
              mt="sm"
              value={form.values.image}
              onChange={(file) => form.setFieldValue("image", file)}
            />

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Service"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
