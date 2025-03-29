import dbConnection, { disconnectDatabase } from "./db";
import { Blog, Menu, PopularMenu, Review } from "../models";

const seedData = async () => {
  await dbConnection();

  if ((await Menu.countDocuments()) === 0) {
    await Menu.insertMany([
      {
        title: "Istanbul Lamb Kebab",
        category: "Turkish",
        ratings: "5",
        price: "18.50",
        description: "Char-grilled spiced lamb skewers served with saffron rice and roasted tomatoes.",
        imageUrl: "/assets/images/hero/slider/item1.png",
      },
      {
        title: "Truffle Mushroom Risotto",
        category: "Italian",
        ratings: "5",
        price: "16.00",
        description: "Creamy Arborio rice slow-simmered with wild mushrooms, parmesan, and truffle oil.",
        imageUrl: "/assets/images/hero/slider/item2.png",
      },
      {
        title: "Avocado Poached Toast",
        category: "Breakfast",
        ratings: "4",
        price: "11.50",
        description: "Sourdough toast topped with smashed avocado, poached eggs, and chili flakes.",
        imageUrl: "/assets/images/hero/slider/item3.png",
      },
      {
        title: "Herb Roasted Chicken Bowl",
        category: "Lunch",
        ratings: "5",
        price: "14.00",
        description: "Tender lemon-herb chicken over quinoa, roasted veggies, and tahini drizzle.",
        imageUrl: "/assets/images/hero/slider/item1.png",
      },
      {
        title: "Seared Salmon Fillet",
        category: "Dinner",
        ratings: "5",
        price: "22.00",
        description: "Crispy-skin Atlantic salmon with garlic asparagus and citrus butter glaze.",
        imageUrl: "/assets/images/hero/slider/item2.png",
      },
    ]);
  }

  if ((await PopularMenu.countDocuments()) === 0) {
    await PopularMenu.insertMany([
      { title: "Istanbul Lamb Kebab", ratings: "5", imageUrl: "/assets/images/hero/slider/item1.png" },
      { title: "Truffle Mushroom Risotto", ratings: "5", imageUrl: "/assets/images/hero/slider/item2.png" },
      { title: "Seared Salmon Fillet", ratings: "5", imageUrl: "/assets/images/hero/slider/item3.png" },
      { title: "Herb Roasted Chicken Bowl", ratings: "4", imageUrl: "/assets/images/hero/slider/item1.png" },
    ]);
  }

  if ((await Blog.countDocuments()) === 0) {
    await Blog.insertMany([
      {
        title: "The Art of Slow-Simmered Spice Blends",
        blogImageUrl: "/assets/images/about-page/serve.jpg",
        innerCoverURL: "/assets/images/about-page/serve.jpg",
        subDescription: "How toasting whole spices unlocks deep, layered aromas in everyday cooking.",
        description1: "Great flavor starts long before the pan hits the flame. At HungryHulk, our chefs toast whole cumin, coriander, and cardamom seeds each morning.",
        description2: "Freshly ground spices retain essential oils that pre-packaged blends lose within weeks, giving every sauce a warm, unmistakable depth.",
        description3: "Try dry-toasting your favorite whole spices for 90 seconds over medium heat before grinding—you will immediately taste the difference.",
      },
      {
        title: "Seasonal Farm-to-Table Sourcing Explained",
        blogImageUrl: "/assets/images/about-page/restaurant.jpg",
        innerCoverURL: "/assets/images/about-page/restaurant.jpg",
        subDescription: "Why rotating our menu with local harvests keeps every plate crisp and vibrant.",
        description1: "Produce picked at peak ripeness requires very little manipulation to shine on the plate.",
        description2: "By partnering directly with nearby farms, we shorten transport time from days to hours.",
        description3: "Every season brings new inspirations to our kitchen, keeping our regulars excited for what is next.",
      },
    ]);
  }

  if ((await Review.countDocuments()) === 0) {
    await Review.insertMany([
      {
        name: "Amina Rahman",
        clientImageUrl: "/assets/images/about-page/serve.jpg",
        review: "The lamb kebab and truffle risotto were phenomenal—arrived hot in under 25 minutes!",
      },
      {
        name: "Daniel Brooks",
        clientImageUrl: "/assets/images/about-page/restaurant.jpg",
        review: "Cozy atmosphere, attentive staff, and easily the freshest seasonal menu in town.",
      },
      {
        name: "Nadia Karim",
        clientImageUrl: "/assets/images/hero/slider/item1.png",
        review: "Ordering online was effortless and every dish tasted like it came straight from the chef's pass.",
      },
    ]);
  }

  console.log("Database seed completed successfully.");
  await disconnectDatabase();
};

void seedData();
