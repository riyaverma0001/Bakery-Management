import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  Select,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { IconTrash } from "@tabler/icons-react";
import {
  useAddProductSectionMutation,
  useGetAdminDashboardDataQuery,
  useGetProductDataQuery,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ProductForm = () => {
  const [products, setProducts] = useState([]); // section products
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const form = useForm({
    initialValues: {
      sectionHeading: "",
      sectionSubheading: "",
    },
  });

  // Fetch navbar + all products
  const { data } = useGetAdminDashboardDataQuery();
  const { data: getProductData } = useGetProductDataQuery(); 
  const [addProductSection] = useAddProductSectionMutation();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  
  const handleAddProduct = (productId) => {
    const selectedProduct = getProductData?.productData?.find((p) => p._id === productId);
    if (selectedProduct && !products.find((p) => p._id === productId)) {
      setProducts([...products, selectedProduct]);
    }
  };

  const handleRemoveProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleSubmit = async (values) => {
    const payload = {
      sectionHeading: values.sectionHeading,
      sectionSubheading: values.sectionSubheading,
      products: products.map((p) => p._id), // only send product IDs
    };

    try {
      const res = await addProductSection(payload).unwrap();
      console.log("Saved successfully:", res);
      toast.success("Product Section saved!");
      form.reset();
      setProducts([]);
    } catch (error) {
      console.error("Error saving section:", error);
      toast.error("Something went wrong!");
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
          <Sidebar navlinks={navlinks} activePath="/productSectionForm" />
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
            Product Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput
              label="Section Heading"
              placeholder="Our Best Products"
              {...form.getInputProps("sectionHeading")}
            />
            <TextInput
              label="Section Subheading"
              placeholder="Freshly baked daily"
              mt="sm"
              {...form.getInputProps("sectionSubheading")}
            />

            <Divider my="md" label="Select Products" />

            <Select
              label="Add Product"
              placeholder="Select product"
              searchable
              data={
                getProductData?.productData?.map((p) => ({
                  value: p._id,
                  label: p.name,
                })) || []
              }
              onChange={handleAddProduct}
            />

            <Divider my="sm" label="Selected Products" />

            {products.map((product, index) => (
              <Paper
                key={product._id}
                shadow="sm"
                p="md"
                my="sm"
                className="bg-white border border-gray-200 rounded-lg"
              >
                <Group position="apart">
                  <div>
                    <b>{product.name}</b> – ₹{product.price}
                  </div>
                  <Button
                    color="red"
                    variant="light"
                    leftSection={<IconTrash size={16} />}
                    onClick={() => handleRemoveProduct(index)}
                  >
                    Remove
                  </Button>
                </Group>
              </Paper>
            ))}

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink">
                Save Product Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};
