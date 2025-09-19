import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddFooterDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const FooterForm = () => {
  const form = useForm({
    initialValues: {
      leftText: "",
      rightText: "",
    },
  });

  const [links, setLinks] = useState([{ name: "", link: "" }]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  // RTK Mutation hook
  const [addFooterData, { isLoading, isError, isSuccess }] = useAddFooterDataMutation();

  const handleSubmit = async (values) => {
    try {
      await addFooterData({
        leftText: values.leftText,
        rightText: values.rightText,
        links,
      }).unwrap();
      toast.success('Footer Section saved successfully!')
    } catch (err) {
      console.error("Error saving footer:", err);
      toast.error('Error saving footer section')
    }
 };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* SIDEBAR */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        {/* Cross button for mobile */}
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

        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/footerForm" />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        {/* Hamburger for mobile */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md bg-white shadow hover:bg-gray-100"
          >
            <img
              src="/images/newicons/menuIcon.png"
              alt="Menu"
              className="w-6 h-6"
            />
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
            Footer Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            {/* Text fields */}
            <TextInput
              label="Left Text"
              placeholder="© 2025 My Store"
              {...form.getInputProps("leftText")}
            />
            <TextInput
              label="Right Text"
              placeholder="All rights reserved"
              {...form.getInputProps("rightText")}
            />

            {/* Links Section */}
            <Divider label="Links" />
            <div className="space-y-4">
              {links.map((l, index) => (
                <Group key={index} grow>
                  <TextInput
                    label="Name"
                    placeholder="Privacy Policy"
                    value={l.name}
                    onChange={(e) => {
                      const updated = [...links];
                      updated[index].name = e.target.value;
                      setLinks(updated);
                    }}
                  />
                  <TextInput
                    label="Link"
                    placeholder="/privacy"
                    value={l.link}
                    onChange={(e) => {
                      const updated = [...links];
                      updated[index].link = e.target.value;
                      setLinks(updated);
                    }}
                  />
                </Group>
              ))}
              <Button
                variant="light"
                color="pink"
                onClick={() => setLinks([...links, { name: "", link: "" }])}
              >
                + Add Link
              </Button>
            </div>

            {/* Submit */}
            <Divider />
            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                Save Footer Section
              </Button>
            </Group>

          </form>
        </Paper>
      </main>
    </div>
  );
};