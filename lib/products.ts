export const categories = ["Bamboo Jar", "Beaker Jar", "Candle Jar", "Chemical Bottle", "Coffee & Yogurt Jar", "Colour Water Bottle", "Essence Bottle", "Fudkoor Jar", "Ghee Jar", "Hexa Jar", "Honey Jar", "ITC Jar", "Matki Jar", "Milk Bottle", "Miscellaneous Jar", "Octa Jar", "Oil Bottle", "Round Jar", "Salsa Jar", "Sauce Bottle", "Screw Jar", "Soda Bottle", "Spice Jar", "Swing Cap Water Bottles", "Water Bottle", "Juice Bottle", "Liquor Bottle", "Perfume Glass Bottles", "Glass Jar", "Glass Bottles"] as const;

export type Product = { id: string; name: string; category: string; capacity: string; image: string; imagePosition: string; description: string };
const capacities = [50, 100, 150, 200, 250, 350, 380, 400, 450, 1000];
const forms = ["Classic", "Compact", "Petite", "Heritage", "Everyday", "Luceela", "Fern", "Tall", "Slim", "Generous"];
const bottleCategories = new Set(["Chemical Bottle", "Colour Water Bottle", "Essence Bottle", "Milk Bottle", "Oil Bottle", "Sauce Bottle", "Soda Bottle", "Swing Cap Water Bottles", "Water Bottle", "Juice Bottle", "Liquor Bottle", "Perfume Glass Bottles", "Glass Bottles"]);

export const products: Product[] = categories.flatMap((category, categoryIndex) => capacities.map((capacity, index) => {
  const bottle = bottleCategories.has(category);
  const cell = (categoryIndex * 3 + index) % 9;
  const name = `${capacity} ML ${forms[index]} ${category}`;
  return { id: `gps-${String(categoryIndex + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`, name, category, capacity: `${capacity} ML`, image: bottle ? "/images/bottles.png" : "/images/jars.png", imagePosition: `${(cell % 3) * 50}% ${Math.floor(cell / 3) * 50}%`, description: `A ${forms[index].toLowerCase()} ${category.toLowerCase()} format for thoughtful glass packaging. Enquire about availability, closures and bulk quantities.` };
}));
