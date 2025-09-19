import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
  ActionIcon,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useAddHeaderDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const HeaderForm = () => {
  const [navLinks, setNavLinks] = useState([{ name: "", link: "" }]);
  const [socialIcons, setSocialIcons] = useState([{ platform: "", image: null, link: "" }]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const form = useForm({
    initialValues: {
      logo: null,
      contact: {
        phone: "",
        email: "",
      },
    },
  });

  const [addHeaderData] = useAddHeaderDataMutation();
  const { data } = useGetAdminDashboardDataQuery();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const handleAddNavLink = () => setNavLinks([...navLinks, { name: "", link: "" }]);
  const handleRemoveNavLink = (index) => setNavLinks(navLinks.filter((_, i) => i !== index));

  const handleAddSocialIcon = () =>
    setSocialIcons([...socialIcons, { platform: "", image: null, link: "" }]);
  const handleRemoveSocialIcon = (index) =>
    setSocialIcons(socialIcons.filter((_, i) => i !== index));

   const handleSubmit = async (values) => {
    const formData = new FormData();

    if (values.logo) formData.append("logo", values.logo);
    formData.append("navLinks", JSON.stringify(navLinks));
    formData.append("contact", JSON.stringify(values.contact));

    // Append social icons JSON (without images)
    const socialData = socialIcons.map(icon => ({
      platform: icon.platform,
      link: icon.link,
    }));
    formData.append("socialIcons", JSON.stringify(socialData));

    // Append images separately
    socialIcons.forEach((icon, index) => {
      if (icon.image) formData.append(`images[${index}]`, icon.image);
    });

    try {
      const result = await addHeaderData(formData).unwrap();
      console.log("✅ Header saved:", result);
      toast.success("Header saved successfully!");
    } catch (error) {
      console.error("❌ Error saving header:", error);
      toast.error("Failed to save header");
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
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
            <img src="/images/newicons/cross.png" alt="Close" className="w-6 h-6" />
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/headerForm" />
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

        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-pink-100 to-pink-50"
        >
          <Title order={2} mb="lg" className="text-[#d6336c]">
            Header Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            {/* Logo */}
            <FileInput
              label="Upload Logo"
              placeholder="Choose logo file"
              accept="image/*"
              {...form.getInputProps("logo")}
            />

            {/* Navigation Links */}
            <Divider label="Navigation Links" />
            <div className="space-y-4">
              {navLinks.map((link, index) => (
                <Group key={index} grow align="flex-end">
                  <TextInput
                    label="Name"
                    placeholder="Home"
                    value={link.name}
                    onChange={(e) => {
                      const updated = [...navLinks];
                      updated[index].name = e.target.value;
                      setNavLinks(updated);
                    }}
                  />
                  <TextInput
                    label="Link"
                    placeholder="/home"
                    value={link.link}
                    onChange={(e) => {
                      const updated = [...navLinks];
                      updated[index].link = e.target.value;
                      setNavLinks(updated);
                    }}
                  />
                  <ActionIcon color="red" variant="light" onClick={() => handleRemoveNavLink(index)}>
                    <IconTrash size={16} />
                  </ActionIcon>
                </Group>
              ))}
              <Button variant="filled" color="pink" onClick={handleAddNavLink}>
                + Add Nav Link
              </Button>
            </div>

            {/* Contact Info */}
            <Divider label="Contact Info" />
            <TextInput label="Phone" placeholder="+91 9876543210" {...form.getInputProps("contact.phone")} />
            <TextInput label="Email" placeholder="info@example.com" {...form.getInputProps("contact.email")} />

            {/* Social Icons */}
            <Divider label="Social Icons" />
            <div className="space-y-4">
              {socialIcons.map((icon, index) => (
                <Group key={index} grow align="flex-end">
                  <TextInput
                    label="Platform"
                    placeholder="Facebook"
                    value={icon.platform}
                    onChange={(e) => {
                      const updated = [...socialIcons];
                      updated[index].platform = e.target.value;
                      setSocialIcons(updated);
                    }}
                  />
                  <FileInput
                    label="Upload Icon"
                    placeholder="Choose image file"
                    accept="image/*"
                    value={icon.image}
                    onChange={(file) => {
                      const updated = [...socialIcons];
                      updated[index].image = file;
                      setSocialIcons(updated);
                    }}
                  />
                  <TextInput
                    label="Link"
                    placeholder="https://facebook.com/example"
                    value={icon.link}
                    onChange={(e) => {
                      const updated = [...socialIcons];
                      updated[index].link = e.target.value;
                      setSocialIcons(updated);
                    }}
                  />
                  <ActionIcon color="red" variant="light" onClick={() => handleRemoveSocialIcon(index)}>
                    <IconTrash size={16} />
                  </ActionIcon>
                </Group>
              ))}
              <Button variant="filled" color="pink" onClick={handleAddSocialIcon}>
                + Add Social Icon
              </Button>
            </div>

            <Divider />
            <Group position="right">
              <Button type="submit" color="pink">
                Save Header
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
