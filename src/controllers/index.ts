import * as popularMenuController from "./popularMenu";
import * as menuController from "./menu";
import * as reviewController from "./review";
import * as blogController from "./blog";
import * as reservationController from "./reservation";
import * as contactController from "./contact";
import * as newsletterController from "./newsletter";
import * as orderController from "./order";

export default {
  ...popularMenuController,
  ...menuController,
  ...reviewController,
  ...blogController,
  ...reservationController,
  ...contactController,
  ...newsletterController,
  ...orderController,
};
