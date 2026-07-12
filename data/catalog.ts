export const catalogCategories = ["All flowers", "Arrangments and Bouquets", "Seasonal Specials"] as const;

export type CatalogCategory = Exclude<(typeof catalogCategories)[number], "All flowers">;

export type CatalogProduct = {
  id: string;
  name: string;
  image: string;
  price: string;
  tag: "Best seller" | "Trending" | "Seasonal" | "BOGO" | "Catalog";
  category: CatalogCategory;
};

const arrangements: CatalogCategory = "Arrangments and Bouquets";
const seasonal: CatalogCategory = "Seasonal Specials";

export const catalogProducts: CatalogProduct[] = [
  { id: "bunch-sunflowers", name: "Bunch Of Sunflowers", image: "/catalog/sunflowers.webp", price: "$39.00", tag: "Best seller", category: arrangements },
  { id: "red-roses-dozen", name: "Red Roses (Dozen)", image: "/catalog/red-roses.webp", price: "$99.00", tag: "Best seller", category: arrangements },
  { id: "white-hydrangeas", name: "Bunch Of White Hydrangeas", image: "/catalog/white-hydrangeas.webp", price: "$30.00", tag: "Best seller", category: arrangements },
  { id: "purple-love", name: "Purple Love", image: "/catalog/purple-love.webp", price: "$89.00", tag: "Best seller", category: arrangements },
  { id: "carnations", name: "Bunch Of Carnation Flowers", image: "/catalog/carnations.webp", price: "$35.00", tag: "Best seller", category: arrangements },
  { id: "sunshine-bouquet", name: "The Sunshine Bouquet", image: "/catalog/sunshine-bouquet.webp", price: "$89.00", tag: "Best seller", category: arrangements },
  { id: "valentine-bouquet", name: "Valentine Bouquet", image: "/catalog/valentine.webp", price: "$175.00", tag: "Best seller", category: arrangements },
  { id: "pom-pom", name: "Bunch Of Pom Pom Flowers", image: "/catalog/pom-pom.webp", price: "$35.00", tag: "Best seller", category: arrangements },
  { id: "sunflower-love", name: "Sunflower Love", image: "/catalog/sunflower-love.webp", price: "$95.00", tag: "Best seller", category: arrangements },
  { id: "daisies", name: "Bunch Of Daisies", image: "/catalog/daisies.webp", price: "$35.00", tag: "Best seller", category: arrangements },
  { id: "colorful-1", name: "Colorful Bouquet #1", image: "/catalog/colorful-1.webp", price: "$94.00", tag: "Best seller", category: arrangements },
  { id: "fluorescent-flame", name: "Fluorescent Flame Bouquet", image: "/catalog/fluorescent-flame.webp", price: "$64.99", tag: "Best seller", category: arrangements },
  { id: "yellow-vase", name: "Yellow Vase", image: "/catalog/yellow-vase.webp", price: "$89.00", tag: "Best seller", category: arrangements },
  { id: "red-petals", name: "Bag Of Red Petals", image: "/catalog/red-petals.webp", price: "$20.00", tag: "Best seller", category: arrangements },
  { id: "white-sunflower", name: "White Sunflower Bouquet", image: "/catalog/white-sunflower.webp", price: "$110.00", tag: "Best seller", category: arrangements },

  { id: "snapdragon", name: "Snapdragon Bunch", image: "/catalog/sunshine-bouquet.webp", price: "$25.00", tag: "Trending", category: arrangements },
  { id: "golden-bouquet", name: "Golden Bouquet", image: "/catalog/yellow-roses.webp", price: "$65.00", tag: "Trending", category: arrangements },
  { id: "mom4", name: "Mom4", image: "/catalog/pink-roses-tulips.webp", price: "$97.00", tag: "Trending", category: arrangements },
  { id: "blue-hydrangeas", name: "Bunch Of Blue Hydrangeas", image: "/catalog/hydrangeas-bouquet.webp", price: "$35.00", tag: "Trending", category: arrangements },
  { id: "delightfully-purple", name: "Delightfully Purple Arrangement", image: "/catalog/purple-love.webp", price: "$99.00", tag: "Trending", category: arrangements },
  { id: "vase-2", name: "Vase #2", image: "/catalog/yellow-vase.webp", price: "$89.00", tag: "Trending", category: arrangements },
  { id: "alstroemeria", name: "Bunch Of Alstroemeria Flowers", image: "/catalog/carnations.webp", price: "$35.00", tag: "Trending", category: arrangements },
  { id: "lisianthus", name: "Bunch Of Lisianthus", image: "/catalog/pom-pom.webp", price: "$35.00", tag: "Trending", category: arrangements },
  { id: "colorful-3", name: "Colorful Bouquet #3", image: "/catalog/colorful-1.webp", price: "$94.00", tag: "Trending", category: arrangements },
  { id: "to-mom", name: "To Mom", image: "/catalog/pink-roses-astromelias.webp", price: "$104.00", tag: "Trending", category: arrangements },
  { id: "thank-bouquet", name: "Thank Bouquet", image: "/catalog/thank-bouquet.webp", price: "$65.00", tag: "Trending", category: seasonal },
  { id: "white-lilies", name: "3 Holand White Lilies", image: "/catalog/white-hydrangeas.webp", price: "$54.00", tag: "Trending", category: arrangements },
  { id: "thankful-for-you", name: "Thankful For You Bouquet", image: "/catalog/thank-bouquet.webp", price: "$98.00", tag: "Trending", category: arrangements },
  { id: "special-season-vase", name: "Special Season Vase", image: "/catalog/special-season.webp", price: "$110.00", tag: "Trending", category: seasonal },
  { id: "lovely-you", name: "Lovely You", image: "/catalog/pink-roses-tulips.webp", price: "$120.00", tag: "Trending", category: arrangements },

  { id: "25-red-roses", name: "25 Red Roses", image: "/catalog/25-red-roses.webp", price: "$145.00", tag: "Catalog", category: arrangements },
  { id: "american-glory", name: "American Glory Flowers", image: "/catalog/american-glory.webp", price: "$98.00", tag: "Catalog", category: arrangements },
  { id: "diamond-pink-roses", name: "25 Diamond Pink Roses", image: "/catalog/pink-roses-tulips.webp", price: "$145.00", tag: "Catalog", category: arrangements },
  { id: "roses-baby-breath", name: "Red Roses And Baby Breath", image: "/catalog/roses-baby-breath.webp", price: "$69.00", tag: "Catalog", category: arrangements },
  { id: "vase-bogo", name: "vase For Bouquet", image: "/catalog/yellow-vase.webp", price: "$18.00", tag: "BOGO", category: arrangements },
  { id: "red-rose-carnations", name: "Red Rose And Carnations Bouquet", image: "/catalog/red-rose-carnations.webp", price: "$99.00", tag: "Catalog", category: arrangements },
  { id: "vase-23", name: "Vase For Bouquet", image: "/catalog/yellow-vase.webp", price: "$23.00", tag: "Catalog", category: arrangements },
  { id: "pink-roses-tulips", name: "Pink Roses And Tulips Bouquet", image: "/catalog/pink-roses-tulips.webp", price: "$98.00", tag: "Catalog", category: arrangements },
  { id: "vase-20", name: "Vase For Bouquet", image: "/catalog/yellow-vase.webp", price: "$20.00", tag: "Catalog", category: arrangements },
  { id: "pink-roses-astromelias", name: "Pink Roses And Astromelias Vase", image: "/catalog/pink-roses-astromelias.webp", price: "$98.00", tag: "Catalog", category: arrangements },
  { id: "hydrangeas-bouquet", name: "Hydrangeas Bouquet", image: "/catalog/hydrangeas-bouquet.webp", price: "$64.00", tag: "Seasonal", category: seasonal },
  { id: "absolute-sweetness", name: "Absolute Sweetness Flowers", image: "/catalog/pink-roses-tulips.webp", price: "$98.00", tag: "Catalog", category: arrangements },
  { id: "blue-hydrangea-lisantrus", name: "Blue Hydrangea And Purple Lisantrus", image: "/catalog/hydrangeas-bouquet.webp", price: "$99.00", tag: "Catalog", category: arrangements },
  { id: "yellow-roses", name: "Yellow Roses Long Stem", image: "/catalog/yellow-roses.webp", price: "$67.00", tag: "Catalog", category: arrangements },
  { id: "springtime-paris", name: "Springtime In Paris", image: "/catalog/springtime-paris.webp", price: "$98.00", tag: "Catalog", category: arrangements },
  { id: "ab-special", name: "A&Bflowershop Special", image: "/catalog/ab-special.webp", price: "$89.00", tag: "Catalog", category: arrangements },
  { id: "pleasing-pink", name: "Perfectly Pleasing Pink", image: "/catalog/pink-roses-astromelias.webp", price: "$99.00", tag: "Catalog", category: arrangements },
  { id: "mix-bouquet", name: "Mix Bouquet", image: "/catalog/colorful-1.webp", price: "$84.00", tag: "Catalog", category: arrangements },
];
