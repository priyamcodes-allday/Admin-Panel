class HomeController {
  async Home(req, res) {
    res.render("home", {});
  }

  async buttons(req, res) {
    res.render("buttons");
  }

  async cards(req, res) {
    res.render("cards");
  }

  async colors(req, res) {
    res.render("utilities-colors");
  }

  async borders(req, res) {
    res.render("utilities-border");
  }

  async animations(req, res) {
    res.render("utilities-animation");
  }

  async others(req, res) {
    res.render("utilities-other");
  }

  async login(req, res) {
    res.render("login");
  }

  async forgotPassword(req, res) {
    res.render("forgot-password");
  }

  async register(req, res) {
    res.render("register");
  }

  async pageNotFound(req, res) {
    res.render("404");
  }

  async blank(req, res) {
    res.render("blank");
  }

  async charts(req, res) {
    res.render("charts");
  }

  async tables(req, res) {
    res.render("tables");
  }
}

module.exports = new HomeController();
