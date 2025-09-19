const Header = require('../model/headerSchema')
const Hero = require('../model/heroSchema')
const Welcome = require('../model/welcomeSchema')
const {ProductSection} = require('../model/productSchema')
const {Product} = require('../model/productSchema')
const SpecialRecipe = require('../model/specialRecipeSchema')
const Service = require('../model/serviceSchema')
const MenuSection = require('../model/menuSchema')
const ClientSection = require('../model/clientSchema')
const ChefSection = require('../model/chefSchema')
const BlogSection = require('../model/blogSchema')
const Contact = require('../model/contactSchema')
const Footer = require('../model/footerSchema')

const { IncomingForm } = require('formidable');
const path = require('path')
const fs = require('fs');

exports.getHeaderData = async (req, res) => {
  try {
    const headerData = await Header.find();
    res.json({ headerData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addHeader = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/header");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple images
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Parse JSON fields
      const navLinks = fields.navLinks
        ? JSON.parse(Array.isArray(fields.navLinks) ? fields.navLinks[0] : fields.navLinks)
        : [];
      const contact = fields.contact
        ? JSON.parse(Array.isArray(fields.contact) ? fields.contact[0] : fields.contact)
        : {};
      const socialIcons = fields.socialIcons
        ? JSON.parse(Array.isArray(fields.socialIcons) ? fields.socialIcons[0] : fields.socialIcons)
        : [];

      // Attach images to socialIcons
      // Attach images to socialIcons safely
Object.keys(files).forEach(key => {
  if (key.startsWith("images")) {
    const index = parseInt(key.match(/\d+/)[0], 10);
    const file = Array.isArray(files[key]) ? files[key][0] : files[key]; // ensure it's a single file
    if (!file) return; // skip if no file
    const ext = path.extname(file.originalFilename || file.newFilename);
    const cleanName = `${Date.now()}-social-${index}${ext}`;
    const newPath = path.join(uploadDir, cleanName);
    fs.renameSync(file.filepath, newPath);
    socialIcons[index].image = `/uploads/header/${cleanName}`;
  }
});

      // Handle logo
      let logoUrl = "";
      if (files.logo) {
        let logoFile = Array.isArray(files.logo) ? files.logo[0] : files.logo;
        const ext = path.extname(logoFile.originalFilename || logoFile.newFilename);
        const cleanName = `${Date.now()}-logo${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(logoFile.filepath, newPath);
        logoUrl = `/uploads/header/${cleanName}`;
      }

      // Create new Header document
      const header = new Header({
        ...(logoUrl && { logo: logoUrl }),
        navLinks,
        contact,
        socialIcons,
      });

      const savedHeader = await header.save();
      res.status(201).json(savedHeader);
    } catch (err) {
      console.error("Error saving header:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getHeroData = async (req, res) => {
  try {
    const heroData = await Hero.find();
    res.json({ heroData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addProductData = async (req, res) => {
    const uploadDir = path.join(__dirname, "../uploads/hero");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // single background image
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const subtitle = Array.isArray(fields.subtitle) ? fields.subtitle[0] : fields.subtitle;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!title || !subtitle) {
        return res.status(400).json({ error: "Title and subtitle are required" });
      }

      let bgFile = files.backgroundImage;
      if (Array.isArray(bgFile)) bgFile = bgFile[0];

      let bgUrl = "";
      if (bgFile) {
        const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
        const cleanName = `${Date.now()}-hero-bg${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(bgFile.filepath, newPath);
        bgUrl = `/uploads/hero/${cleanName}`;
      }

      const hero = new Hero({
        title,
        subtitle,
        buttonText,
        buttonLink,
        backgroundImage: bgUrl,
      });

      const savedHero = await hero.save();
      res.status(201).json(savedHero);
    } catch (err) {
      console.error("Error saving hero:", err);

      if (files.backgroundImage && files.backgroundImage.filepath && fs.existsSync(files.backgroundImage.filepath)) {
        fs.unlinkSync(files.backgroundImage.filepath);
      }

      res.status(500).json({ error: err.message });
    }
  });
}

exports.getWelcomeData = async (req, res) => {
  try {
    const welcomeData = await Welcome.find();
    res.json({ welcomeData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postWelcomeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/welcome");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // only 1 image for welcome
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Safely handle formidable arrays
      const heading = Array.isArray(fields.heading) ? fields.heading[0] : fields.heading;
      const subHeading = Array.isArray(fields.subHeading) ? fields.subHeading[0] : fields.subHeading;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!heading || !description) {
        return res.status(400).json({ error: "Heading and description are required" });
      }

      // Handle image
      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      let imageUrl = "";
      if (imageFile) {
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/welcome/${cleanName}`;
      }

      // Save to DB
      const welcome = new Welcome({
        heading,
        subHeading,
        description,
        buttonText,
        buttonLink,
        image: imageUrl,
      });

      const savedWelcome = await welcome.save();
      res.status(201).json(savedWelcome);
    } catch (err) {
      console.error("Error saving welcome:", err);

      if (files.image && files.image.filepath && fs.existsSync(files.image.filepath)) {
        fs.unlinkSync(files.image.filepath); // cleanup temp file
      }

      res.status(500).json({ error: err.message });
    }
  });
};

// renamed method for Product
exports.getProducts = async (req, res) => {
  try {
    // populate products so frontend gets full product info, not just IDs
    const productData = await Product.find();
    res.json({ productData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductSectionData = async (req, res) => {
  try {
    // populate products so frontend gets full product info, not just IDs
    const productData = await ProductSection.find().populate("products");
    res.json({ productData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addProductSection = async (req, res) =>{
   try {
    const { sectionHeading, sectionSubheading, products } = req.body;

    // products should be array of ObjectIds
    const newSection = new ProductSection({
      sectionHeading,
      sectionSubheading,
      products
    });

    await newSection.save();

    res.status(201).json({
      message: "Product section created successfully",
      productSection: newSection
    });
  } catch (error) {
    console.error("Error saving product section:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

exports.addProduct = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/products");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // single image
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Handle formidable v3+ arrays
      const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const price = Array.isArray(fields.price) ? parseFloat(fields.price[0]) : parseFloat(fields.price);
      const mrp = Array.isArray(fields.mrp) ? parseFloat(fields.mrp[0]) : parseFloat(fields.mrp);
      const category = Array.isArray(fields.category) ? fields.category[0] : fields.category;
      const recipe = Array.isArray(fields.recipe) ? fields.recipe[0] : fields.recipe;
      const isAvailable = Array.isArray(fields.isAvailable)
        ? fields.isAvailable[0] === "true"
        : fields.isAvailable === "true";

      if (!name || !price || !category) {
        return res.status(400).json({ error: "Name, price, and category are required" });
      }

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      let imageUrl = "";
      if (imageFile) {
        // Clean filename
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/products/${cleanName}`;
      }

      // Create Product
      const product = new Product({
        name,
        description,
        price,
        mrp,
        category,
        recipe,
        isAvailable,
        image: imageUrl,
      });

      const savedProduct = await product.save();
      res.status(201).json(savedProduct);
    } catch (err) {
      console.error("Error saving product:", err);

      if (files.image && files.image.filepath && fs.existsSync(files.image.filepath)) {
        fs.unlinkSync(files.image.filepath); // cleanup temp file
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.getSpecialRecipeData = async (req, res) => {
  try {
    const specialRecipeData = await SpecialRecipe.find();
    res.json({ specialRecipeData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postSpecialRecipeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/special-recipe");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple files
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Extract fields safely
      const heading = Array.isArray(fields.heading) ? fields.heading[0] : fields.heading;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!heading || !description) {
        return res.status(400).json({ error: "Heading and description are required" });
      }

      // Handle image
      let imageUrl = null;
      let bgImageUrl = null;

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (imageFile) {
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-image-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/special-recipe/${cleanName}`;
      }

      // Handle background image
      let bgFile = files.backgroundImage;
      if (Array.isArray(bgFile)) bgFile = bgFile[0];

      if (bgFile) {
        const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
        const cleanName = `${Date.now()}-bg-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(bgFile.filepath, newPath);
        bgImageUrl = `/uploads/special-recipe/${cleanName}`;
      }

      // Save to DB
      const specialRecipe = new SpecialRecipe({
        heading,
        description,
        buttonText,
        buttonLink,
        image: imageUrl,
        backgroundImage: bgImageUrl,
      });

      const savedRecipe = await specialRecipe.save();
      res.status(201).json(savedRecipe);
    } catch (err) {
      console.error("Error saving special recipe:", err);

      // Clean up temp files if error happens
      if (files.image && files.image.filepath) {
        fs.unlinkSync(files.image.filepath);
      }
      if (files.backgroundImage && files.backgroundImage.filepath) {
        fs.unlinkSync(files.backgroundImage.filepath);
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.getServiceData = async (req, res) => {
  try {
    const serviceData = await Service.find();
    res.json({ serviceData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postServiceForm = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/service");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Handle arrays for formidable v3+
      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;

      if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
      }

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (!imageFile) {
        return res.status(400).json({ error: "No image uploaded" });
      }

      // Clean filename
      const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
      const cleanName = `${Date.now()}-${title.toLowerCase().replace(/\s+/g, '-')}${ext}`;
      const newPath = path.join(uploadDir, cleanName);

      fs.renameSync(imageFile.filepath, newPath);

      const imageUrl = `/uploads/service/${cleanName}`;

      const service = new Service({ title, description, image: imageUrl });
      const savedService = await service.save();

      res.status(201).json(savedService);
    } catch (err) {
      console.error("Error saving service:", err);
      if (files.image && files.image.filepath) {
        fs.unlinkSync(files.image.filepath);
      }
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getMenuData = async (req, res) => {
  try {
    const menuData = await MenuSection.find();
    res.json({ menuData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postMenuData = async (req, res) => {
  // res.send('post route for menu works')
   try {
    const { heading, subheading, items } = req.body;

    // Basic validation
    if (!heading || !subheading || !Array.isArray(items)) {
      return res.status(400).json({ message: "Heading, subheading and items are required" });
    }

    const menuSection = new MenuSection({
      heading,
      subheading,
      items,
    });

    const savedMenu = await menuSection.save();
    res.status(201).json(savedMenu);
  } catch (error) {
    console.error("Error saving menu section:", error);
    res.status(500).json({ message: error.message });
  }
}

exports.getClientData = async (req, res) => {
  try {
    const clientData = await ClientSection.find();
    res.json({ clientData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postClientData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/clients");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // since clients can have multiple images
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionHeading = Array.isArray(fields.sectionHeading)
        ? fields.sectionHeading[0]
        : fields.sectionHeading;

      if (!sectionHeading) {
        return res.status(400).json({ error: "Section heading is required" });
      }

      // Fields for multiple clients will come as arrays
      const clientNames = Array.isArray(fields.clientName)
        ? fields.clientName
        : [fields.clientName];
      const feedbacks = Array.isArray(fields.feedback)
        ? fields.feedback
        : [fields.feedback];
      const designations = Array.isArray(fields.designation)
        ? fields.designation
        : [fields.designation];

      // Handle multiple images
      let images = [];
      if (files.image) {
        const imageFiles = Array.isArray(files.image) ? files.image : [files.image];

        images = imageFiles.map((imageFile, idx) => {
          const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
          const cleanName = `${Date.now()}-${clientNames[idx]
            .toLowerCase()
            .replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);

          fs.renameSync(imageFile.filepath, newPath);

          return `/uploads/clients/${cleanName}`;
        });
      }

      // Combine all into clients array
      const clients = clientNames.map((name, idx) => ({
        clientName: name,
        feedback: feedbacks[idx] || "",
        designation: designations[idx] || "",
        image: images[idx] || "",
      }));

      const clientSection = new ClientSection({
        sectionHeading,
        clients,
      });

      const savedClientSection = await clientSection.save();
      res.status(201).json(savedClientSection);
    } catch (err) {
      console.error("Error saving client section:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getChefData = async (req, res) => {
  try {
    const chefData = await ChefSection.find();
    res.json({ chefData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postChefData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/chefs");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple files
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Ensure sectionHeading and sectionDescription are strings
      const sectionHeading = fields.sectionHeading
        ? Array.isArray(fields.sectionHeading)
          ? fields.sectionHeading[0]
          : fields.sectionHeading
        : "Our Chefs";

      const sectionDescription = fields.sectionDescription
        ? Array.isArray(fields.sectionDescription)
          ? fields.sectionDescription[0]
          : fields.sectionDescription
        : "Meet our expert chefs";

      // Parse chefs array from frontend
      const chefsData = fields.chefs
        ? JSON.parse(Array.isArray(fields.chefs) ? fields.chefs[0] : fields.chefs)
        : [];

      if (!Array.isArray(chefsData) || chefsData.length === 0) {
        return res.status(400).json({ error: "At least one chef is required" });
      }

      // Process uploaded images
      chefsData.forEach((chef, index) => {
        const fileKey = `images[${index}]`;
        if (files[fileKey]) {
          let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-${chef.name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          chef.image = `/uploads/chefs/${cleanName}`;
        }
      });

      // Create a new ChefSection document every time
      const chefSection = new ChefSection({
        sectionHeading,
        sectionDescription,
        chefs: chefsData,
      });

      const savedChefSection = await chefSection.save();
      res.status(201).json(savedChefSection);
    } catch (err) {
      console.error("Error saving chef:", err);

      // Clean up uploaded files on error
      Object.values(files).forEach(file => {
        const f = Array.isArray(file) ? file[0] : file;
        if (f && f.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
      });

      res.status(500).json({ error: err.message });
    }
  });
};

exports.getBlogData = async (req, res) => {
  try {
    const blogData = await BlogSection.find();
    res.json({ blogData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postBlogData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/blogs");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple files
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Handle section fields
      const sectionHeading = fields.sectionHeading
        ? Array.isArray(fields.sectionHeading)
          ? fields.sectionHeading[0]
          : fields.sectionHeading
        : "Latest Blog";

      const sectionSubheading = fields.sectionSubheading
        ? Array.isArray(fields.sectionSubheading)
          ? fields.sectionSubheading[0]
          : fields.sectionSubheading
        : "an turn into your instructor your helper, your";

      const bgText = fields.bgText
        ? Array.isArray(fields.bgText)
          ? fields.bgText[0]
          : fields.bgText
        : "Best ways to create an extra ordinary cake";

      // Background image handling
      let bgImage = null;
      if (files.bgImage) {
        let file = Array.isArray(files.bgImage) ? files.bgImage[0] : files.bgImage;
        const ext = path.extname(file.originalFilename || file.newFilename);
        const cleanName = `${Date.now()}-bg${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(file.filepath, newPath);
        bgImage = `/uploads/blogs/${cleanName}`;
      }

      // Parse blogs array from frontend
      const blogsData = fields.blogs
        ? JSON.parse(Array.isArray(fields.blogs) ? fields.blogs[0] : fields.blogs)
        : [];

      if (!Array.isArray(blogsData) || blogsData.length === 0) {
        return res.status(400).json({ error: "At least one blog is required" });
      }

      // Process each blog’s image
      blogsData.forEach((blog, index) => {
        const fileKey = `blogImages[${index}]`; // expect frontend to send like this
        if (files[fileKey]) {
          let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-${blog.title.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          blog.image = `/uploads/blogs/${cleanName}`;
        }
      });

      // Create new BlogSection document
      const blogSection = new BlogSection({
        sectionHeading,
        sectionSubheading,
        bgText,
        bgImage,
        blogs: blogsData,
      });

      const savedBlogSection = await blogSection.save();
      res.status(201).json(savedBlogSection);
    } catch (err) {
      console.error("Error saving blog:", err);

      // Clean up uploaded files on error
      Object.values(files).forEach(file => {
        const f = Array.isArray(file) ? file[0] : file;
        if (f && f.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
      });

      res.status(500).json({ error: err.message });
    }
  });
};

exports.getContactData = async (req, res) => {
  try {
    const contactData = await Contact.find();
    res.json({ contactData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.postContactForm = (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/contact");

//   // Ensure folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true, // because socialIcons can have multiple images
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       // Handle arrays in formidable v3+
//       const aboutText = Array.isArray(fields.aboutText) ? fields.aboutText[0] : fields.aboutText;

//       // Parse JSON fields sent as string
//       const socialIcons = fields.socialIcons ? JSON.parse(fields.socialIcons) : [];
//       const quickLinks = fields.quickLinks ? JSON.parse(fields.quickLinks) : [];
//       const workTimes = fields.workTimes ? JSON.parse(fields.workTimes) : [];
//       const contactInfo = fields.contactInfo ? JSON.parse(fields.contactInfo) : {};

//       // Handle social icon images
//       if (files.socialIcons) {
//         const filesArray = Array.isArray(files.socialIcons) ? files.socialIcons : [files.socialIcons];
//         filesArray.forEach((file, index) => {
//           const ext = path.extname(file.originalFilename || file.newFilename);
//           const cleanName = `${Date.now()}-${socialIcons[index].platform.toLowerCase().replace(/\s+/g, '-')}${ext}`;
//           const newPath = path.join(uploadDir, cleanName);

//           fs.renameSync(file.filepath, newPath);

//           // store relative URL in DB
//           socialIcons[index].image = `/uploads/contact/${cleanName}`;
//         });
//       }

//       const contact = new Contact({
//         aboutText,
//         socialIcons,
//         quickLinks,
//         workTimes,
//         contactInfo,
//       });

//       const savedContact = await contact.save();

//       res.status(201).json(savedContact);
//     } catch (error) {
//       console.error("Error saving contact section:", error);

//       // Remove uploaded files on error
//       if (files.socialIcons) {
//         const filesArray = Array.isArray(files.socialIcons) ? files.socialIcons : [files.socialIcons];
//         filesArray.forEach((file) => {
//           if (file.filepath && fs.existsSync(file.filepath)) {
//             fs.unlinkSync(file.filepath);
//           }
//         });
//       }

//       res.status(500).json({ error: error.message });
//     }
//   });
// };

exports.postContactForm = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/contact");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple files (for social icons)
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // About text
      const aboutText = Array.isArray(fields.aboutText)
        ? fields.aboutText[0]
        : fields.aboutText;

      // Parse JSON strings (frontend must send arrays as JSON.stringify([...]))
      const quickLinks = fields.quickLinks ? JSON.parse(fields.quickLinks) : [];
      const workTimes = fields.workTimes ? JSON.parse(fields.workTimes) : [];
      const contactInfo = fields.contactInfo ? JSON.parse(fields.contactInfo) : {};

      // Handle social icons with optional file uploads
      let socialIcons = [];
      if (fields.socialIcons) {
        socialIcons = JSON.parse(fields.socialIcons); // [{platform, link}, ...]

        socialIcons = await Promise.all(
          socialIcons.map(async (icon, idx) => {
            let file = files[`socialIcons[${idx}][image]`];
            if (Array.isArray(file)) file = file[0];

            let imageUrl = icon.image || ""; // fallback if no new image uploaded

            if (file) {
              const ext = path.extname(file.originalFilename || file.newFilename);
              const cleanName = `${Date.now()}-${icon.platform
                .toLowerCase()
                .replace(/\s+/g, "-")}${ext}`;
              const newPath = path.join(uploadDir, cleanName);

              fs.renameSync(file.filepath, newPath);
              imageUrl = `/uploads/contact/${cleanName}`;
            }

            return {
              platform: icon.platform,
              link: icon.link,
              image: imageUrl,
            };
          })
        );
      }

      // Save to DB
      const contact = new Contact({
        aboutText,
        socialIcons,
        quickLinks,
        workTimes,
        contactInfo,
      });

      const savedContact = await contact.save();
      res.status(201).json(savedContact);
    } catch (err) {
      console.error("Error saving contact:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getFooterData = async (req, res) => {
  try {
    const footerData = await Footer.find();
    res.json({ footerData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postFooterData = async (req, res) => {
  // res.send('post footer works')
    try {
    const { leftText, rightText, links } = req.body;

    // Basic validation
    if (!leftText || !rightText) {
      return res.status(400).json({ message: "LeftText and RightText are required" });
    }

    const footer = new Footer({
      leftText,
      rightText,
      links,
    });

    const savedFooter = await footer.save();
    res.status(201).json(savedFooter);
  } catch (error) {
    console.error("Error saving footer:", error);
    res.status(500).json({ message: "Server Error" });
  }
}