import express from "express";
import controllers from "../controllers";
import { optionalAuth, requireAdmin, requireAuth } from "../middleware/auth";
import {
  authRateLimiter,
  publicWriteRateLimiter,
} from "../middleware/rateLimiter";

const router = express.Router();

// Auth
router.post("/api/auth/register", authRateLimiter, controllers.register);
router.post("/api/auth/login", authRateLimiter, controllers.login);
router.get("/api/auth/me", requireAuth, controllers.getCurrentUser);

// Public + Admin Popular Menu
router
  .route("/api/popularmenu")
  .post(requireAuth, requireAdmin, controllers.addPopularMenu)
  .get(controllers.getAllPopularMenu);

router
  .route("/api/popularmenu/:id")
  .patch(requireAuth, requireAdmin, controllers.updatePopularMenu)
  .delete(requireAuth, requireAdmin, controllers.deletePopularMenu);

// Public + Admin Menu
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
  .post(publicWriteRateLimiter, controllers.addReview)
  .get(controllers.getAllReview);

router
  .route("/api/review/:id")
  .patch(requireAuth, requireAdmin, controllers.updateReview)
  .delete(requireAuth, requireAdmin, controllers.deleteReview);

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
  .post(publicWriteRateLimiter, controllers.createReservation)
  .get(requireAuth, requireAdmin, controllers.getAllReservations);

router
  .route("/api/reservations/:id")
  .patch(requireAuth, requireAdmin, controllers.updateReservation)
  .delete(requireAuth, requireAdmin, controllers.deleteReservation);

router.patch(
  "/api/reservations/:id/status",
  requireAuth,
  requireAdmin,
  controllers.updateReservationStatus
);

// Contact & Newsletter
router
  .route("/api/contact")
  .post(publicWriteRateLimiter, controllers.createContactMessage)
  .get(requireAuth, requireAdmin, controllers.getAllContactMessages);

router.delete(
  "/api/contact/:id",
  requireAuth,
  requireAdmin,
  controllers.deleteContactMessage
);

router
  .route("/api/newsletter")
  .post(publicWriteRateLimiter, controllers.subscribeNewsletter)
  .get(requireAuth, requireAdmin, controllers.getAllNewsletterSubscribers);

router.delete(
  "/api/newsletter/:id",
  requireAuth,
  requireAdmin,
  controllers.deleteNewsletterSubscriber
);

// Orders
router.get("/api/orders/my", requireAuth, controllers.getMyOrders);

router
  .route("/api/orders")
  .post(publicWriteRateLimiter, optionalAuth, controllers.createOrder)
  .get(requireAuth, requireAdmin, controllers.getAllOrders);

router
  .route("/api/orders/:id")
  .patch(requireAuth, requireAdmin, controllers.updateOrder)
  .delete(requireAuth, requireAdmin, controllers.deleteOrder);

router.patch(
  "/api/orders/:id/status",
  requireAuth,
  requireAdmin,
  controllers.updateOrderStatus
);

// Admin dashboard & users
router.get("/api/admin/stats", requireAuth, requireAdmin, controllers.getAdminStats);

router
  .route("/api/admin/users")
  .get(requireAuth, requireAdmin, controllers.getAllUsers)
  .post(requireAuth, requireAdmin, controllers.createUserByAdmin);

router
  .route("/api/admin/users/:id")
  .patch(requireAuth, requireAdmin, controllers.updateUserByAdmin)
  .delete(requireAuth, requireAdmin, controllers.deleteUserByAdmin);

router.patch(
  "/api/admin/users/:id/role",
  requireAuth,
  requireAdmin,
  controllers.updateUserRole
);

export default router;
