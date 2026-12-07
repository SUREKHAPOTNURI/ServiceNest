const router = require("express").Router();
const serviceController = require("../controllers/serviceController");

router.post("/", serviceController.createService);
router.get("/", serviceController.getServices);

module.exports = router;