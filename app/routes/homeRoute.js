const express = require("express");
const router = express.Router();
const HomeController = require("../controller/homeController");
const homeController = require("../controller/homeController");

router.get("/", HomeController.Home);
router.get("/buttons", homeController.buttons);
router.get("/cards", homeController.cards);
router.get("/utilities-color", HomeController.colors);
router.get("/utilities-border", HomeController.borders);
router.get("/utilities-animation", HomeController.animations);
router.get("/utilities-other", HomeController.others);
router.get("/login", HomeController.login);
router.get("/forgot-password", HomeController.forgotPassword);
router.get("/register", HomeController.register);
router.get("/404", HomeController.pageNotFound);
router.get("/blank", HomeController.blank);
router.get("/charts", HomeController.charts);
router.get("/tables", HomeController.tables);

module.exports = router;
