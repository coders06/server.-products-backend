const router = require("express").Router();
const controller = require("../controllers/product.controller");
const validate = require("../middleware/validateProduct");

router.post("/", validate, controller.createProduct);
router.get("/", controller.getProducts);
router.get("/:id", controller.getProductById);
router.put("/:id", validate, controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;