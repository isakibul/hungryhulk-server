import express from "express";
import controllers from "../controllers";
import { optionalAuth, requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

// Auth
router.post("/api/auth/register", controllers.register);
router.post("/api/auth/login", controllers.login);
router.get("/api/auth/me", requireAuth, controllers.getCurrentUser);

// Public + Admin Menu
router
  .route("/api/popularmenu")
  .post(requireAuth, requireAdmin, controllers.addPopularMenu)
  .get(controllers.getAllPopularMenu);

router
  .route("/api/menu")
  .post(requireAuth, requireAdmin, controllers.addMenu)
  .get(controllers.getAllMenu);

router
  .route("/api/menu/:id")
  .patch(requireAuth, requireAdmin, controllers.updateMenu)
  .delete(requireAuth, requireAdmin, controllers.deleteMenu);

// Reviews
router
  .route("/api/review")
  .post(controllers.addReview)
  .get(controllers.getAllReview);

// Blogs
router
  .route("/api/blog")
  .post(requireAuth, requireAdmin, controllers.addBlog)
  .get(controllers.getAllBlog);

router
  .route("/api/blog/:id")
  .get(controllers.getBlogById)
  .patch(requireAuth, requireAdmin, controllers.updateBlog)
  .delete(requireAuth, requireAdmin, controllers.deleteBlog);

// Reservations
router
  .route("/api/reservations")
  .post(controllers.createReservation)
  .get(requireAuth, requireAdmin, controllers.getAllReservations);

router.patch(
  "/api/reservations/:id/status",
  requireAuth,
  requireAdmin,
  controllers.updateReservationStatus
);
router.delete(
  "/api/reservations/:id",
  requireAuth,
  requireAdmin,
  controllers.deleteReservation
);

// Contact & Newsletter
router
  .route("/api/contact")
  .post(controllers.createContactMessage)
  .get(requireAuth, requireAdmin, controllers.getAllContactMessages);

router.delete(
  "/api/contact/:id",
  requireAuth,
  requireAdmin,
  controllers.deleteContactMessage
);

router
  .route("/api/newsletter")
  .post(controllers.subscribeNewsletter)
  .get(requireAuth, requireAdmin, controllers.getAllNewsletterSubscribers);

// Orders
router.get("/api/orders/my", requireAuth, controllers.getMyOrders);

router
  .route("/api/orders")
  .post(optionalAuth, controllers.createOrder)
  .get(requireAuth, requireAdmin, controllers.getAllOrders);

router.patch(
  "/api/orders/:id/status",
  requireAuth,
  requireAdmin,
  controllers.updateOrderStatus
);

// Admin dashboard & users
router.get("/api/admin/stats", requireAuth, requireAdmin, controllers.getAdminStats);
router.get("/api/admin/users", requireAuth, requireAdmin, controllers.getAllUsers);
router.patch(
  "/api/admin/users/:id/role",
  requireAuth,
  requireAdmin,
  controllers.updateUserRole
);

export default router;
