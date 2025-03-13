import express from "express";
import controllers from "../controllers";

const router = express.Router();

router
  .route("/api/popularmenu")
  .post(controllers.addPopularMenu)
  .get(controllers.getAllPopularMenu);

router
  .route("/api/menu")
  .post(controllers.addMenu)
  .get(controllers.getAllMenu);

router
  .route("/api/review")
  .post(controllers.addReview)
  .get(controllers.getAllReview);

router
  .route("/api/blog")
  .post(controllers.addBlog)
  .get(controllers.getAllBlog);

export default router;
