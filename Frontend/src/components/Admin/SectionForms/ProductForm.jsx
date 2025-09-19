import { useState } from "react";
import {
  TextInput,
  Textarea,
  NumberInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
  Checkbox,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Sidebar } from "../Sidebar";
import { IconTrash } from "@tabler/icons-react";
import {
  useGetAdminDashboardDataQuery,
  useAddProductMutation,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const AddProductForm = () => {
  const [products, setProducts] = useState([
    {
      name: "",
      image: null,
      description: "",
      price: 0,
      mrp: 0,
      category: "",
      recipe: "",
      isAvailable: true,
    },
  ]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addProduct, { isLoading }] = useAddProductMutation();

  const handleAddProduct = () => {
    setProducts([
      ...products,
      {
        name: "",
        image: null,
        description: "",
        price: 0,
        mrp: 0,
        category: "",
        recipe: "",
        isAvailable: true,
      },
    ]);
  };

  const handleRemoveProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      // currently only first product (loop if needed later)
      const product = products[0];
      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("mrp", product.mrp);
      formData.append("category", product.category);
      formData.append("recipe", product.recipe);
      formData.append("isAvailable", product.isAvailable);
      if (product.image) {
        formData.append("image", product.image); // File object
      }

      const result = await addProduct(formData).unwrap();
      toast.success("Product Saved successfully!")
      console.log("✅ Product saved:", result);
      // alert("Product saved successfully!");
    } catch (err) {
      console.error("❌ Error saving product:", err);
      toast.error("error saving product")
      alert("Error saving product");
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
            <img
              src="/images/newicons/cross.png"
              alt="Close"
              className="w-6 h-6"
            />
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/addProduct" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6">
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
            Add Product Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-6"
          >
            <Divider my="md" label="Products" />

            {products.map((product, index) => (
              <Paper
                key={index}
                shadow="sm"
                p="md"
                my="sm"
                className="bg-white border border-gray-200 rounded-lg"
              >
                <Group grow align="flex-end">
                  <TextInput
                    label="Name"
                    placeholder="Chocolate Cake"
                    value={product.name}
                    onChange={(e) => {
                      const updated = [...products];
                      updated[index].name = e.target.value;
                      setProducts(updated);
                    }}
                  />
                  <FileInput
                    label="Image"
                    placeholder="Choose image file"
                    accept="image/*"
                    value={product.image}
                    onChange={(file) => {
                      const updated = [...products];
                      updated[index].image = file;
                      setProducts(updated);
                    }}
                  />
                </Group>

                <Textarea
                  label="Description"
                  placeholder="Delicious chocolate cake..."
                  mt="sm"
                  value={product.description}
                  onChange={(e) => {
                    const updated = [...products];
                    updated[index].description = e.target.value;
                    setProducts(updated);
                  }}
                />

                <Group grow mt="sm">
                  <NumberInput
                    label="Price"
                    value={product.price}
                    onChange={(val) => {
                      const updated = [...products];
                      updated[index].price = val;
                      setProducts(updated);
                    }}
                  />
                  <NumberInput
                    label="MRP"
                    value={product.mrp}
                    onChange={(val) => {
                      const updated = [...products];
                      updated[index].mrp = val;
                      setProducts(updated);
                    }}
                  />
                  <TextInput
                    label="Category"
                    placeholder="Cakes"
                    value={product.category}
                    onChange={(e) => {
                      const updated = [...products];
                      updated[index].category = e.target.value;
                      setProducts(updated);
                    }}
                  />
                </Group>

                <Textarea
                  label="Recipe"
                  placeholder="Flour, Sugar, Chocolate..."
                  mt="sm"
                  value={product.recipe}
                  onChange={(e) => {
                    const updated = [...products];
                    updated[index].recipe = e.target.value;
                    setProducts(updated);
                  }}
                />

                <Checkbox
                  label="Available"
                  mt="sm"
                  checked={product.isAvailable}
                  onChange={(e) => {
                    const updated = [...products];
                    updated[index].isAvailable = e.currentTarget.checked;
                    setProducts(updated);
                  }}
                />

                <Button
                  mt="sm"
                  color="red"
                  variant="light"
                  leftSection={<IconTrash size={16} />}
                  onClick={() => handleRemoveProduct(index)}
                >
                  Remove Product
                </Button>
              </Paper>
            ))}

            <Button
              mt="sm"
              variant="filled"
              color="pink"
              onClick={handleAddProduct}
            >
              + Add Product
            </Button>

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink" loading={isLoading}>
                {isLoading ? "Saving..." : "Save Product"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};