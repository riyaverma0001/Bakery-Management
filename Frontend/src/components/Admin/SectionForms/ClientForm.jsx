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
import { useGetAdminDashboardDataQuery, useAddClientDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ClientForm = () => {
  const form = useForm({
    initialValues: {
      sectionHeading: "",
    },
  });

  const [clients, setClients] = useState([
    { clientName: "", feedback: "", designation: "", image: null },
  ]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addClientData, { isLoading }] = useAddClientDataMutation();

  const handleAddClient = () => {
    setClients([
      ...clients,
      { clientName: "", feedback: "", designation: "", image: null },
    ]);
  };

  const handleRemoveClient = (index) => {
    setClients(clients.filter((_, i) => i !== index));
  };

   const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("sectionHeading", values.sectionHeading);

      clients.forEach((client, idx) => {
        formData.append("clientName", client.clientName);
        formData.append("feedback", client.feedback);
        formData.append("designation", client.designation);
        if (client.image) {
          formData.append("image", client.image); // multiple file uploads
        }
      });

      const result = await addClientData(formData).unwrap();
      console.log("Client Section saved:", result);
      toast.success("Client Section Created Successfully")
    } catch (err) {
      console.error("Error saving client section:", err);
      toast.error("Failed to create client section")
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
          <Sidebar navlinks={navlinks} activePath="/clientForm" />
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
            Client Form
          </h2>
        </div>

        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-pink-100 to-pink-50"
        >
          <Title
            order={2}
            mb="lg"
            className="text-[#d6336c] text-center md:text-left"
          >
            Client Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
          >
            <TextInput
              label="Section Heading"
              placeholder="Our Clients"
              {...form.getInputProps("sectionHeading")}
            />

            <Divider my="md" label="Clients" />

            {clients.map((client, index) => (
              <div key={index} className="mb-4">
                <Group grow align="flex-end">
                  <TextInput
                    label="Client Name"
                    placeholder="John Doe"
                    value={client.clientName}
                    onChange={(e) => {
                      const updated = [...clients];
                      updated[index].clientName = e.target.value;
                      setClients(updated);
                    }}
                  />
                  <TextInput
                    label="Designation"
                    placeholder="CEO, Company"
                    value={client.designation}
                    onChange={(e) => {
                      const updated = [...clients];
                      updated[index].designation = e.target.value;
                      setClients(updated);
                    }}
                  />
                </Group>

                <Textarea
                  label="Feedback"
                  placeholder="Client feedback here..."
                  mt="sm"
                  value={client.feedback}
                  onChange={(e) => {
                    const updated = [...clients];
                    updated[index].feedback = e.target.value;
                    setClients(updated);
                  }}
                />

                <FileInput
                  label="Client Image"
                  placeholder="Upload image"
                  accept="image/*"
                  mt="sm"
                  value={client.image}
                  onChange={(file) => {
                    const updated = [...clients];
                    updated[index].image = file;
                    setClients(updated);
                  }}
                />

                <Button
                  color="red"
                  variant="light"
                  mt="sm"
                  onClick={() => handleRemoveClient(index)}
                >
                  Remove Client
                </Button>

                <Divider my="sm" />
              </div>
            ))}

            <Button variant="filled" color="pink" onClick={handleAddClient}>
              + Add Client
            </Button>

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink">
                Save Client Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};