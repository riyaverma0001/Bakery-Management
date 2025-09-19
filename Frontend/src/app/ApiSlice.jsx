import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bakeryApi = createApi({
  reducerPath: "bakeryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("userToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Cart", "Products", "Footer", "ProductSection"], // ✅ add tag types
  endpoints: (builder) => ({
    // sections //
    getHeader: builder.query({
      query: () => "/headerData",
    }),
    getHero: builder.query({
      query: () => "/heroData",
    }),
    getWelcome: builder.query({
      query: () => "/welcomeData",
    }),
    getProductData: builder.query({
      query: () => "/product",
    }),
    getProducts: builder.query({
      query: () => "/productData",
      providesTags: ["Products"],
    }),
    getSpecialRecipe: builder.query({
      query: () => "/specialRecipeData",
    }),
    getServices: builder.query({
      query: () => "/serviceData",
    }),
    getMenu: builder.query({
      query: () => "/menuData",
    }),
    getClients: builder.query({
      query: () => "/clientData",
    }),
    getChefs: builder.query({
      query: () => "/chefData",
    }),
    getBlogs: builder.query({
      query: () => "/blogData",
    }),
    getContacts: builder.query({
      query: () => "/contactData",
    }),
    getFooter: builder.query({
      query: () => "/footerData",
    }),
    //post
    addFooterData: builder.mutation({
      query: (footerData) => ({
        url: "/footerData",
        method: "POST",
        body: footerData,
        headers: { "Content-Type": "application/json" },
      }),
      invalidatesTags: ["Footer"],
    }),
    addMenuData: builder.mutation({
      query: (menuData) => ({
        url: "/menuData", // backend POST route
        method: "POST",
        body: menuData, // JSON body
      }),
      invalidatesTags: ["Menu"], // refresh menu query if needed
    }),
    addService: builder.mutation({
      query: (formData) => ({
        url: "/serviceData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Service"],
    }),

    //pending
    addContact: builder.mutation({
      query: (contactData) => ({
        url: "/contactData",
        method: "POST",
        body: contactData, // FormData object
      }),
      invalidatesTags: ["Contact"],
    }),

    addProduct: builder.mutation({
      query: (formData) => ({
        url: "/addProduct",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Products"],
    }),
    addProductSection: builder.mutation({
      query: (formData) => ({
        url: "/addProductSectionData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["ProductSection"],
    }),
    addHeader: builder.mutation({
      query: (formData) => ({
        url: "/addHeaderData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Header"],
    }),
    addHero: builder.mutation({
      query: (formData) => ({
        url: "/addHeroData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Hero"],
    }),
    addWelcome: builder.mutation({
      query: (formData) => ({
        url: "/addWelcomeData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Welcome"],
    }),
    addSpecialRecipeData: builder.mutation({
      query: (formData) => ({
        url: "/addSpecialRecipeData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Special Recipe"],
    }),
    addClientData: builder.mutation({
      query: (formData) => ({
        url: "/addClientData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Client"],
    }),
    addChefData: builder.mutation({
      query: (formData) => ({
        url: "/addChefData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Chef"],
    }),
    addBlogData: builder.mutation({
      query: (formData) => ({
        url: "/addBlogData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Blog"],
    }),

    // user
    SignupUser: builder.mutation({
      query: (user) => ({
        url: "/api/signup",
        method: "POST",
        body: user,
      }),
    }),
    LoginUser: builder.mutation({
      query: (credentials) => ({
        url: "/api/login",
        method: "POST",
        body: credentials,
        headers: { "Content-Type": "application/json" },
      }),
    }),
    LogoutUser: builder.mutation({
      query: (user) => ({
        url: "/api/logout",
        method: "POST",
        body: user,
      }),
    }),

    // cart
    getCart: builder.query({
      query: (userId) => `/api/cart/${userId}`,
      providesTags: ["Cart"], // ✅ so mutations can refresh this
    }),
    addToCart: builder.mutation({
      query: ({ userId, productId, quantity, price }) => ({
        url: `/api/addToCart/${userId}`,
        method: "POST",
        body: { productId, quantity, price },
      }),
      invalidatesTags: ["Cart"], // ✅ refresh cart after add
    }),
    deleteItemFromCart: builder.mutation({
      query: ({ userId, productId }) => ({
        url: `/api/cart/${userId}/delete/${productId}`,
        method: "DELETE",
        body: { userId, productId },
      }),
      invalidatesTags: ["Cart"], // ✅ refresh cart after delete
    }),
    updateCartItem: builder.mutation({
      query: ({ userId, productId, quantity }) => ({
        url: `/api/cart/${userId}/update/${productId}`,
        method: "PUT",
        body: { userId, productId, quantity },
      }),
      invalidatesTags: ["Cart"], // ✅ refresh cart after update
    }),

    //admin sections
    getAdminDashboardData: builder.query({
      query: () => "/api/adminDashboardData",
    }),
    addHeaderData: builder.mutation({
      query: (formData) => ({
        url: "/addHeaderData",
        method: "POST",
        body: formData, // ⚡ FormData
      }),
      invalidatesTags: ["Header"],
    }),

    //admin
    SignupAdmin: builder.mutation({
      query: (admin) => ({
        url: "/api/admin/signup",
        method: "POST",
        body: admin,
      }),
    }),
    LoginAdmin: builder.mutation({
      query: (credentials) => ({
        url: "/api/admin/login",
        method: "POST",
        body: credentials,
        headers: { "Content-Type": "application/json" },
      }),
    }),
    LogoutAdmin: builder.mutation({
      query: (admin) => ({
        url: "/api/admin/logout",
        method: "POST",
        body: admin,
      }),
    }),
  }),
});

export const {
  useGetHeaderQuery,
  useGetHeroQuery,
  useGetWelcomeQuery,
  useGetProductDataQuery,     //product
  useGetProductsQuery,        //product section
  useGetSpecialRecipeQuery,
  useGetServicesQuery,
  useGetMenuQuery,
  useGetClientsQuery,
  useGetChefsQuery,
  useGetBlogsQuery,
  useGetContactsQuery,
  useGetFooterQuery,
  //post sections
  useAddFooterDataMutation,
  useAddMenuDataMutation,
  useAddServiceMutation,
  useAddContactMutation,
  useAddProductMutation,
  useAddProductSectionMutation,
  useAddHeaderMutation,
  useAddHeroMutation,
  useAddWelcomeMutation,
  useAddSpecialRecipeDataMutation,
  useAddClientDataMutation,
  useAddChefDataMutation,
  useAddBlogDataMutation,
  // user
  useSignupUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  // cart
  useGetCartQuery,
  useAddToCartMutation,
  useDeleteItemFromCartMutation,
  useUpdateCartItemMutation,
  //admin
  useGetAdminDashboardDataQuery,
  useAddHeaderDataMutation,
  useSignupAdminMutation,
  useLoginAdminMutation,
  useLogoutAdminMutation,
} = bakeryApi;
