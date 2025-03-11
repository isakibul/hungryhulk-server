import * as popularMenuController from "./popularMenu";
import * as menuController from "./menu";
import * as reviewController from "./review";
import * as blogController from "./blog";

export default {
  ...popularMenuController,
  ...menuController,
  ...reviewController,
  ...blogController,
};
