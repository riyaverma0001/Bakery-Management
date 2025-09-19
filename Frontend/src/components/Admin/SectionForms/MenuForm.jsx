import { useState } from "react";
import {
  TextInput,
  NumberInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  Select,
  Textarea,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddMenuDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const MenuForm = () => {
  const [menuItems, setMenuItems] = useState([
    { name: "", description: "", price: 0, section: "left" },
  ]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const form = useForm({
    initialValues: {
      heading: "",
      subheading: "",
    },
  });

  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  // RTK Mutation hook
  const [addMenuData, { isLoading, isError, isSuccess }] = useAddMenuDataMutation();

  const handleAddMenuItem = () => {
    setMenuItems([...menuItems, { name: "", description: "", price: 0, section: "left" }]);
  };

  const handleRemoveMenuItem = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async (values) => {
    try {
      await addMenuData({
        heading: values.heading,
        subheading: values.subheading,
        items: menuItems,
      }).unwrap();
      toast.success("New menu Created Successfully!")
    } catch (err) {
      console.error("Error saving menu:", err);
      toast.error("Error creating menu")
    }
  };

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
          <Sidebar navlinks={navlinks} activePath="/menuForm" />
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
            Menu Section Form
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
              placeholder="Menu Heading"
              {...form.getInputProps("heading")}
            />

            <Textarea
              label="Subheading"
              placeholder="Menu Subheading"
              {...form.getInputProps("subheading")}
            />

            <Divider my="md" label="Menu Items" />

            {menuItems.map((item, index) => (
              <div key={index} className="mb-4">
                <Group grow align="flex-end">
                  <TextInput
                    label="Name"
                    placeholder="Dish Name"
                    value={item.name}
                    onChange={(e) => {
                      const updated = [...menuItems];
                      updated[index].name = e.target.value;
                      setMenuItems(updated);
                    }}
                  />
                  <NumberInput
                    label="Price"
                    placeholder={0}
                    value={item.price}
                    onChange={(val) => {
                      const updated = [...menuItems];
                      updated[index].price = val;
                      setMenuItems(updated);
                    }}
                  />
                  <Select
                    label="Section"
                    data={["left", "right"]}
                    value={item.section}
                    onChange={(val) => {
                      const updated = [...menuItems];
                      updated[index].section = val;
                      setMenuItems(updated);
                    }}
                  />
                </Group>
                <Textarea
                  label="Description"
                  placeholder="Dish description"
                  mt="sm"
                  value={item.description}
                  onChange={(e) => {
                    const updated = [...menuItems];
                    updated[index].description = e.target.value;
                    setMenuItems(updated);
                  }}
                />
                <Button
                  color="red"
                  variant="light"
                  mt="sm"
                  onClick={() => handleRemoveMenuItem(index)}
                >
                  Remove Item
                </Button>
                <Divider my="sm" />
              </div>
            ))}

            <Button variant="filled" color="pink" onClick={handleAddMenuItem}>
              + Add Menu Item
            </Button>

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                Save Menu Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
