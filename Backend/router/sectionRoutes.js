const express = require("express");
const router = express.Router();
const sectionController = require("../controller/sectionController");
// const upload = require('../middleware/upload')

router.get("/headerData", sectionController.getHeaderData);
router.post("/addHeaderData", sectionController.addHeader);

router.get("/heroData", sectionController.getHeroData);
router.post('/addHeroData', sectionController.addProductData)

router.get("/welcomeData", sectionController.getWelcomeData);
router.post("/addWelcomeData", sectionController.postWelcomeData);

router.get("/productData", sectionController.getProductSectionData);   //product section
router.post("/addProductSectionData", sectionController.addProductSection);   //product section
router.get("/product", sectionController.getProducts);   //product section
router.post("/addProduct", sectionController.addProduct);

router.get("/specialRecipeData", sectionController.getSpecialRecipeData);
router.post("/addSpecialRecipeData", sectionController.postSpecialRecipeData);

router.get("/serviceData", sectionController.getServiceData);
router.post('/serviceData', sectionController.postServiceForm)

router.get("/menuData", sectionController.getMenuData);
router.post("/menuData", sectionController.postMenuData)

router.get("/clientData", sectionController.getClientData);
router.post("/addClientData", sectionController.postClientData);

router.get("/chefData", sectionController.getChefData);
router.post("/addChefData", sectionController.postChefData);

router.get("/blogData", sectionController.getBlogData);
router.post("/addBlogData", sectionController.postBlogData);

router.get("/contactData", sectionController.getContactData);
router.post("/contactData", sectionController.postContactForm);

router.get("/footerData", sectionController.getFooterData);
router.post("/footerData", sectionController.postFooterData);

module.exports = router;