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
  ActionIcon,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddChefDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ChefForm = () => {
  const [chefs, setChefs] = useState([{ name: "", designation: "", bio: "", image: null }]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const form = useForm({
    initialValues: {
      sectionHeading: "",
      sectionDescription: "",
    },
  });

  const [addChefData, { isLoading }] = useAddChefDataMutation();
  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const handleAddChef = () => setChefs([...chefs, { name: "", designation: "", bio: "", image: null }]);
  const handleRemoveChef = (index) => setChefs(chefs.filter((_, i) => i !== index));

  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("sectionHeading", values.sectionHeading);
    formData.append("sectionDescription", values.sectionDescription);

    // Prepare chef data without images
    const chefData = chefs.map((chef) => ({
      name: chef.name,
      designation: chef.designation,
      bio: chef.bio,
    }));
    formData.append("chefs", JSON.stringify(chefData));

    // Append images separately
    chefs.forEach((chef, index) => {
      if (chef.image) formData.append(`images[${index}]`, chef.image);
    });

    try {
      const result = await addChefData(formData).unwrap();
      console.log("✅ Chef section saved:", result);
      toast.success("Chef section saved successfully!");
    } catch (error) {
      console.error("❌ Error saving chef section:", error);
      toast.error("Failed to save chef section");
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        <div className="flex justify-end p-4 md:hidden">
          <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-full hover:bg-gray-200">
            <img src="/images/newicons/cross.png" alt="Close" className="w-6 h-6" />
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/chefForm" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Hamburger for mobile */}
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
            Chef Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            {/* Section Heading & Description */}
            <TextInput label="Section Heading" placeholder="Our Chefs" {...form.getInputProps("sectionHeading")} />
            <Textarea
              label="Section Description"
              placeholder="Meet our professional chefs..."
              {...form.getInputProps("sectionDescription")}
            />

            <Divider label="Chefs" my="md" />

            {/* Dynamic Chef Inputs */}
            <div className="space-y-4">
              {chefs.map((chef, index) => (
                <Paper key={index} shadow="xs" radius="md" p="md" className="bg-white">
                  <Group grow align="flex-end">
                    <TextInput
                      label="Name"
                      placeholder="Chef Name"
                      value={chef.name}
                      onChange={(e) => {
                        const updated = [...chefs];
                        updated[index].name = e.target.value;
                        setChefs(updated);
                      }}
                    />
                    <TextInput
                      label="Designation"
                      placeholder="Head Chef"
                      value={chef.designation}
                      onChange={(e) => {
                        const updated = [...chefs];
                        updated[index].designation = e.target.value;
                        setChefs(updated);
                      }}
                    />
                  </Group>

                  <Textarea
                    label="Bio"
                    placeholder="Short biography..."
                    mt="sm"
                    value={chef.bio}
                    onChange={(e) => {
                      const updated = [...chefs];
                      updated[index].bio = e.target.value;
                      setChefs(updated);
                    }}
                  />

                  <FileInput
                    label="Upload Image"
                    placeholder="Choose image file"
                    accept="image/*"
                    mt="sm"
                    value={chef.image}
                    onChange={(file) => {
                      const updated = [...chefs];
                      updated[index].image = file;
                      setChefs(updated);
                    }}
                  />

                  <ActionIcon color="red" variant="light" mt="sm" onClick={() => handleRemoveChef(index)}>
                    <IconTrash size={16} />
                  </ActionIcon>
                </Paper>
              ))}

              <Button variant="filled" color="pink" onClick={handleAddChef}>
                + Add Chef
              </Button>
            </div>

            <Divider />
            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Chef Section"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
