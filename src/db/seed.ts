import bcrypt from "bcryptjs";
import env from "../config/env";
import dbConnection, { disconnectDatabase } from "./db";
import {
  Blog,
  ContactMessage,
  Menu,
  NewsletterSubscriber,
  Order,
  PopularMenu,
  Reservation,
  Review,
  User,
} from "../models";

const menuSeed = [
  // Turkish
  {
    title: "Istanbul Lamb Kebab",
    category: "Turkish",
    ratings: "5",
    price: "18.50",
    description:
      "Char-grilled spiced lamb skewers served with saffron rice, blistered tomatoes, and sumac onions.",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Adana Spiced Kofta Platter",
    category: "Turkish",
    ratings: "5",
    price: "17.00",
    description:
      "Hand-minced Anatolian beef kofta grilled over hardwood embers with warm flatbread and garlic yogurt.",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Crispy Cheese Pide",
    category: "Turkish",
    ratings: "4",
    price: "13.50",
    description:
      "Stone-baked boat-shaped Turkish flatbread topped with melted kasar cheese, roasted peppers, and herbs.",
    imageUrl:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  },

  // Italian
  {
    title: "Truffle Mushroom Risotto",
    category: "Italian",
    ratings: "5",
    price: "16.50",
    description:
      "Creamy Arborio rice slow-simmered with wild porcini mushrooms, aged Parmigiano-Reggiano, and truffle oil.",
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Wood-Fired Margherita Pizza",
    category: "Italian",
    ratings: "5",
    price: "15.00",
    description:
      "San Marzano tomato sauce, fresh buffalo mozzarella, basil leaves, and cold-pressed olive oil on sourdough crust.",
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Pesto Burrata Tagliatelle",
    category: "Italian",
    ratings: "4",
    price: "17.50",
    description:
      "Fresh ribbon pasta tossed in toasted pine-nut basil pesto and finished with creamy Pugliese burrata.",
    imageUrl:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
  },

  // Breakfast
  {
    title: "Avocado Poached Egg Toast",
    category: "Breakfast",
    ratings: "5",
    price: "11.50",
    description:
      "Country sourdough toast layered with smashed Hass avocado, two poached eggs, microgreens, and chili flakes.",
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Brioche Berry French Toast",
    category: "Breakfast",
    ratings: "5",
    price: "12.50",
    description:
      "Thick-cut caramelized brioche dusted with cinnamon sugar, fresh berries, whipped mascarpone, and maple syrup.",
    imageUrl:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Shakshuka Baked Eggs",
    category: "Breakfast",
    ratings: "4",
    price: "13.00",
    description:
      "Spiced tomato and roasted bell pepper skillet baked with farm eggs, crumbled feta, and crusty artisan bread.",
    imageUrl:
      "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80",
  },

  // Lunch
  {
    title: "Herb Roasted Chicken Bowl",
    category: "Lunch",
    ratings: "5",
    price: "14.50",
    description:
      "Tender lemon-herb grilled chicken over fluffy quinoa, charred sweet potatoes, greens, and tahini drizzle.",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Smoky Smash Beef Burger",
    category: "Lunch",
    ratings: "5",
    price: "15.50",
    description:
      "Double seared Angus patties, aged cheddar, caramelized onions, house pickles, and smoky aioli on toasted brioche.",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Crispy Halloumi Wrap",
    category: "Lunch",
    ratings: "4",
    price: "12.00",
    description:
      "Golden pan-seared halloumi cheese with roasted zucchini, hummus, pickled red cabbage, and mint yogurt.",
    imageUrl:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
  },

  // Dinner
  {
    title: "Seared Atlantic Salmon",
    category: "Dinner",
    ratings: "5",
    price: "22.50",
    description:
      "Crispy-skin salmon fillet over garlic mashed potatoes, buttered asparagus, and lemon-dill veloute.",
    imageUrl:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Prime Ribeye Steak",
    category: "Dinner",
    ratings: "5",
    price: "28.00",
    description:
      "12oz dry-aged ribeye basted with rosemary garlic butter, served alongside roasted baby potatoes and jus.",
    imageUrl:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Slow-Braised Lamb Shank",
    category: "Dinner",
    ratings: "5",
    price: "24.50",
    description:
      "Six-hour red-wine and thyme braised lamb shank falling off the bone over creamy polenta and glazed carrots.",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
];

const popularMenuSeed = [
  {
    title: "Istanbul Lamb Kebab",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Truffle Mushroom Risotto",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Seared Atlantic Salmon",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Smoky Smash Beef Burger",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Wood-Fired Margherita Pizza",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Herb Roasted Chicken Bowl",
    ratings: "4",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Prime Ribeye Steak",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Brioche Berry French Toast",
    ratings: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
  },
];

const blogSeed = [
  {
    title: "The Art of Slow-Simmered Spice Blends",
    blogImageUrl:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "How toasting whole spices unlocks deep, layered aromas in everyday cooking.",
    description1:
      "Great flavor starts long before the pan hits the flame. At HungryHulk, our chefs toast whole cumin, coriander, Aleppo pepper, and cardamom seeds each morning in dry cast-iron skillets.",
    description2:
      "Freshly ground spices retain volatile essential oils that pre-packaged blends lose within weeks, giving every marinade and reduction a warm, unmistakable depth.",
    description3:
      "Try dry-toasting your favorite whole spices for 90 seconds over medium heat until fragrant, cool them briefly, and grind right before cooking—you will taste the difference immediately.",
  },
  {
    title: "Seasonal Farm-to-Table Sourcing Explained",
    blogImageUrl:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "Why rotating our menu with local harvests keeps every plate crisp and vibrant.",
    description1:
      "Produce picked at peak ripeness requires very little manipulation to shine on the plate. Sweet heirloom tomatoes, tender baby greens, and earthy mushrooms speak for themselves.",
    description2:
      "By partnering directly with regional growers, we shorten transit time from days to hours, preserving texture, natural sweetness, and nutrition.",
    description3:
      "Every season brings fresh inspiration to our kitchen, allowing our regulars to discover limited-run specials alongside their year-round favorites.",
  },
  {
    title: "Secrets Behind a Perfectly Blistered Sourdough Crust",
    blogImageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "Cold fermentation, high hydration, and blistering oven heat make all the difference.",
    description1:
      "Our pizza and Turkish pide doughs rest in cold fermentation for 48 hours. That slow patience builds complex flavor and a light, airy crumb that never feels heavy.",
    description2:
      "When stretched by hand and slid onto a 450-degree stone hearth, trapped steam lifts the rim in under two minutes while creating signature leopard charring.",
    description3:
      "Top it simply with crushed San Marzano tomatoes, fresh mozzarella, and sweet basil so the crust remains the star of every bite.",
  },
  {
    title: "Mastering the Weeknight Risotto Without Stress",
    blogImageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "Warm broth, steady stirring, and a cold butter finish turn simple rice into velvet.",
    description1:
      "Many home cooks avoid risotto thinking it demands constant wrist-aching stirring. In reality, gentle periodic agitation and warm stock are the true secrets.",
    description2:
      "Toasting Arborio or Carnaroli rice in olive oil and shallots until the edges turn translucent keeps each grain al dente while releasing silky starch.",
    description3:
      "Take the pan off the heat before folding in cold cubed butter and freshly grated Parmigiano—this final step, called mantecatura, gives risotto its glossy restaurant sheen.",
  },
  {
    title: "Why Charcoal Grilling Elevates Mediterranean Skewers",
    blogImageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "Hardwood embers lock in juices while adding subtle, aromatic smoke to every kebab.",
    description1:
      "Gas burners bring convenience, but natural lump charcoal brings unmistakable character. As marinades drip onto glowing embers, fragrant wisps rise back around the meat.",
    description2:
      "We marinate our lamb and chicken skewers overnight in strained yogurt, grated onion, olive oil, and Aleppo pepper so the exterior caramelizes while the center stays tender.",
    description3:
      "Resting the skewers for three minutes on warm flatbread lets the bread soak up every drop of seasoned juice before reaching your table.",
  },
  {
    title: "Designing a Balanced Brunch Table for Weekend Gatherings",
    blogImageUrl:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80",
    innerCoverURL:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    subDescription:
      "Pair savory skillets with bright citrus, flaky pastries, and freshly brewed espresso.",
    description1:
      "The best brunch spreads strike a harmony between rich comfort and crisp brightness. Balance warm shakshuka or avocado toast with a platter of berries and toasted brioche.",
    description2:
      "Prepare components like herb yogurt, pickled onions, and berry compote the night before so morning hosting stays relaxed and joyful.",
    description3:
      "Finish the table with fresh-squeezed orange juice and dark-roast coffee, and let everyone build their own plate at an unhurried pace.",
  },
];

const reviewSeed = [
  {
    name: "Amina Rahman",
    clientImageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    review:
      "The Istanbul lamb kebab and truffle risotto were phenomenal—arrived piping hot in under 25 minutes!",
  },
  {
    name: "Daniel Brooks",
    clientImageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    review:
      "Warm ambiance, attentive staff, and easily the freshest seasonal menu in the neighborhood.",
  },
  {
    name: "Nadia Karim",
    clientImageUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    review:
      "Ordering online was effortless and every dish tasted like it came straight from the chef's pass.",
  },
  {
    name: "Tariq Hassan",
    clientImageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    review:
      "The seared Atlantic salmon had the crispiest skin I have ever had. Already booked a table for Friday!",
  },
  {
    name: "Elena Morales",
    clientImageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    review:
      "Weekend brunch here is unbeatable—the shakshuka and brioche French toast are an instant favorite.",
  },
  {
    name: "Marcus Chen",
    clientImageUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    review:
      "Generous portions, bold spices, and super clean packaging for delivery. Easily a 5-star kitchen.",
  },
];

const reservationSeed = [
  {
    name: "Sophia Bennett",
    email: "sophia.bennett@example.com",
    phone: "+1 (555) 481-2290",
    guests: 4,
    date: "2025-06-05",
    time: "19:30",
    notes: "Window table if available, celebrating an anniversary.",
    status: "CONFIRMED" as const,
  },
  {
    name: "Rafiul Islam",
    email: "rafiul.islam@example.com",
    phone: "+1 (555) 309-8841",
    guests: 2,
    date: "2025-06-06",
    time: "20:00",
    notes: "Prefer quiet corner seating.",
    status: "PENDING" as const,
  },
];

const contactSeed = [
  {
    name: "Hannah Lee",
    email: "hannah.lee@example.com",
    message:
      "Hi! Do you offer private catering platters for a 30-person office lunch next month?",
  },
  {
    name: "Omar Farooq",
    email: "omar.farooq@example.com",
    message:
      "Just wanted to compliment the kitchen on last night's ribeye steak and risotto!",
  },
];

const newsletterSeed = [
  { email: "amina.rahman@example.com" },
  { email: "daniel.brooks@example.com" },
  { email: "nadia.karim@example.com" },
];

const seedData = async () => {
  const shouldReset = process.argv.includes("--reset");
  await dbConnection();

  if (shouldReset) {
    await Promise.all([
      Menu.deleteMany({}),
      PopularMenu.deleteMany({}),
      Blog.deleteMany({}),
      Review.deleteMany({}),
      Reservation.deleteMany({}),
      ContactMessage.deleteMany({}),
      NewsletterSubscriber.deleteMany({}),
      Order.deleteMany({}),
      User.deleteMany({}),
    ]);
    console.log("Existing collections cleared (--reset).");
  }

  const existingAdmin = await User.findOne({ email: env.adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const adminPasswordHash = await bcrypt.hash(env.adminPassword, 10);
    await User.create({
      name: "HungryHulk Admin",
      email: env.adminEmail.toLowerCase(),
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    });
    console.log(`Seeded admin account (${env.adminEmail}).`);
  }

  const customerEmail = "customer@hungryhulk.kitchen";
  const existingCustomer = await User.findOne({ email: customerEmail });
  if (!existingCustomer) {
    const customerPasswordHash = await bcrypt.hash("Customer@12345", 10);
    await User.create({
      name: "Amina Rahman",
      email: customerEmail,
      passwordHash: customerPasswordHash,
      role: "CUSTOMER",
    });
    console.log(`Seeded sample customer account (${customerEmail}).`);
  }

  let seededMenus = await Menu.find();
  if (seededMenus.length === 0) {
    seededMenus = await Menu.insertMany(menuSeed);
    console.log(`Seeded ${seededMenus.length} menu items.`);
  }

  if ((await PopularMenu.countDocuments()) === 0) {
    const popular = await PopularMenu.insertMany(popularMenuSeed);
    console.log(`Seeded ${popular.length} popular dishes.`);
  }

  if ((await Blog.countDocuments()) === 0) {
    const blogs = await Blog.insertMany(blogSeed);
    console.log(`Seeded ${blogs.length} blog articles.`);
  }

  if ((await Review.countDocuments()) === 0) {
    const reviews = await Review.insertMany(reviewSeed);
    console.log(`Seeded ${reviews.length} guest reviews.`);
  }

  if ((await Reservation.countDocuments()) === 0) {
    const reservations = await Reservation.insertMany(reservationSeed);
    console.log(`Seeded ${reservations.length} reservations.`);
  }

  if ((await ContactMessage.countDocuments()) === 0) {
    const contacts = await ContactMessage.insertMany(contactSeed);
    console.log(`Seeded ${contacts.length} contact messages.`);
  }

  if ((await NewsletterSubscriber.countDocuments()) === 0) {
    const subscribers = await NewsletterSubscriber.insertMany(newsletterSeed);
    console.log(`Seeded ${subscribers.length} newsletter subscribers.`);
  }

  if ((await Order.countDocuments()) === 0 && seededMenus.length >= 2) {
    const first = seededMenus[0];
    const second = seededMenus[3] || seededMenus[1];
    const firstPrice = parseFloat(String(first.price || "0")) || 18.5;
    const secondPrice = parseFloat(String(second.price || "0")) || 16.5;

    const orders = await Order.insertMany([
      {
        customerName: "Amina Rahman",
        customerEmail: "amina.rahman@example.com",
        deliveryAddress: "14 Oakridge Lane, Apt 4B",
        items: [
          {
            menuId: String(first._id),
            title: String(first.title),
            price: firstPrice,
            quantity: 2,
            imageUrl: first.imageUrl,
          },
          {
            menuId: String(second._id),
            title: String(second.title),
            price: secondPrice,
            quantity: 1,
            imageUrl: second.imageUrl,
          },
        ],
        totalQuantity: 3,
        totalPrice: Number((firstPrice * 2 + secondPrice).toFixed(2)),
        status: "PREPARING",
      },
    ]);
    console.log(`Seeded ${orders.length} sample orders.`);
  }

  console.log("Database seed completed successfully.");
  await disconnectDatabase();
};

seedData().catch(async (err) => {
  console.error("Database seed failed:", err);
  await disconnectDatabase();
  process.exit(1);
});
