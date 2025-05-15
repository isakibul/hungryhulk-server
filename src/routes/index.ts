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

router.get("/api/blog/:id", controllers.getBlogById);

router
  .route("/api/reservations")
  .post(controllers.createReservation)
  .get(controllers.getAllReservations);

router.post("/api/contact", controllers.createContactMessage);
router.post("/api/newsletter", controllers.subscribeNewsletter);

router
  .route("/api/orders")
  .post(controllers.createOrder)
  .get(controllers.getAllOrders);

export default router;
