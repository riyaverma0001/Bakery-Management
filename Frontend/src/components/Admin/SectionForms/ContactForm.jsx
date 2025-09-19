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
  useAddContactMutation,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ContactForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addContact, { isLoading }] = useAddContactMutation();

  const form = useForm({
    initialValues: {
      aboutText: "",
      contactInfo: {
        phone: "",
        storeName: "",
        address: "",
        email: "",
      },
    },
  });

  const [socialIcons, setSocialIcons] = useState([
    { platform: "", image: null, link: "" },
  ]);
  const [quickLinks, setQuickLinks] = useState([{ name: "", link: "" }]);
  const [workTimes, setWorkTimes] = useState([{ day: "", time: "" }]);

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();

      // simple fields
      formData.append("aboutText", values.aboutText);
      formData.append("contactInfo", JSON.stringify(values.contactInfo));
      formData.append("quickLinks", JSON.stringify(quickLinks));
      formData.append("workTimes", JSON.stringify(workTimes));

      // social icons with files
      formData.append("socialIcons", JSON.stringify(
        socialIcons.map((icon) => ({
          platform: icon.platform,
          link: icon.link,
          image: icon.image ? icon.image.name : "", // backend will replace if file uploaded
        }))
      ));

      socialIcons.forEach((icon, index) => {
        if (icon.image) {
          formData.append(`socialIcons[${index}][image]`, icon.image);
        }
      });

      const result = await addContact(formData).unwrap();
      console.log("Contact section saved:", result);
      toast.success('Contact information saved successfully')
    } catch (err) {
      console.error("Error saving contact section:", err);
      toast.error('Error saving Contact information')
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
          <Sidebar navlinks={navlinks} activePath="/contactForm" />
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
            Contact Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            {/* About Section */}
            <Textarea
              label="About Text"
              placeholder="Write about your store..."
              {...form.getInputProps("aboutText")}
            />

            {/* Social Icons */}
            <Divider label="Social Icons" />
            {socialIcons.map((s, index) => (
              <Group key={index} grow>
                <TextInput
                  label="Platform"
                  placeholder="Facebook"
                  value={s.platform}
                  onChange={(e) => {
                    const updated = [...socialIcons];
                    updated[index].platform = e.target.value;
                    setSocialIcons(updated);
                  }}
                />
                <FileInput
                  label="Icon Image"
                  accept="image/*"
                  value={s.image}
                  onChange={(file) => {
                    const updated = [...socialIcons];
                    updated[index].image = file;
                    setSocialIcons(updated);
                  }}
                />
                <TextInput
                  label="Link"
                  placeholder="https://facebook.com"
                  value={s.link}
                  onChange={(e) => {
                    const updated = [...socialIcons];
                    updated[index].link = e.target.value;
                    setSocialIcons(updated);
                  }}
                />
              </Group>
            ))}
            <Button
              variant="light"
              color="pink"
              onClick={() =>
                setSocialIcons([
                  ...socialIcons,
                  { platform: "", image: null, link: "" },
                ])
              }
            >
              + Add Social Icon
            </Button>

            {/* Quick Links */}
            <Divider label="Quick Links" />
            {quickLinks.map((q, index) => (
              <Group key={index} grow>
                <TextInput
                  label="Name"
                  placeholder="Home"
                  value={q.name}
                  onChange={(e) => {
                    const updated = [...quickLinks];
                    updated[index].name = e.target.value;
                    setQuickLinks(updated);
                  }}
                />
                <TextInput
                  label="Link"
                  placeholder="/home"
                  value={q.link}
                  onChange={(e) => {
                    const updated = [...quickLinks];
                    updated[index].link = e.target.value;
                    setQuickLinks(updated);
                  }}
                />
              </Group>
            ))}
            <Button
              variant="light"
              color="pink"
              onClick={() => setQuickLinks([...quickLinks, { name: "", link: "" }])}
            >
              + Add Quick Link
            </Button>

            {/* Work Times */}
            <Divider label="Work Times" />
            {workTimes.map((w, index) => (
              <Group key={index} grow>
                <TextInput
                  label="Day"
                  placeholder="Monday"
                  value={w.day}
                  onChange={(e) => {
                    const updated = [...workTimes];
                    updated[index].day = e.target.value;
                    setWorkTimes(updated);
                  }}
                />
                <TextInput
                  label="Time"
                  placeholder="9 AM - 5 PM"
                  value={w.time}
                  onChange={(e) => {
                    const updated = [...workTimes];
                    updated[index].time = e.target.value;
                    setWorkTimes(updated);
                  }}
                />
              </Group>
            ))}
            <Button
              variant="light"
              color="pink"
              onClick={() => setWorkTimes([...workTimes, { day: "", time: "" }])}
            >
              + Add Work Time
            </Button>

            {/* Contact Info */}
            <Divider label="Contact Info" />
            <TextInput
              label="Phone"
              placeholder="123-456-7890"
              {...form.getInputProps("contactInfo.phone")}
            />
            <TextInput
              label="Store Name"
              placeholder="My Store"
              {...form.getInputProps("contactInfo.storeName")}
            />
            <TextInput
              label="Address"
              placeholder="123 Street, City"
              {...form.getInputProps("contactInfo.address")}
            />
            <TextInput
              label="Email"
              placeholder="example@mail.com"
              {...form.getInputProps("contactInfo.email")}
            />

            {/* Submit */}
            <Divider />
            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Contact Section"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
