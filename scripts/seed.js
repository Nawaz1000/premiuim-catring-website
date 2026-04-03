const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://sayednawaz2006_db_user:78xBA3bzR9xzKcfX@cluster0.chvkyar.mongodb.net/catering?retryWrites=true&w=majority";

const DishSchema = new mongoose.Schema({
  name: String,
  price: String,
  category: String,
  image: String,
  description: String,
});

const Dish = mongoose.models.Dish || mongoose.model('Dish', DishSchema);

const dishes = [
  // KEBABS
  { 
    name: "Chicken Cutlet", 
    price: "50 Rs.", 
    category: "KEBABS", 
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=800",
    description: "Crispy, golden-brown chicken patties infused with traditional herbs and mild spices."
  },
  { 
    name: "Chicken Russian Kebabs", 
    price: "50 Rs.", 
    category: "KEBABS", 
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    description: "A textures-rich masterpiece made with shredded chicken, white sauce, and fine vermicelli."
  },
  { 
    name: "Chicken Reshmi Kebabs", 
    price: "50 Rs.", 
    category: "KEBABS", 
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800",
    description: "Silky, melt-in-your-mouth chicken skewers marinated in cream, cashew paste, and mild spices."
  },
  { 
    name: "Royal Kebabs", 
    price: "40 Rs.", 
    category: "KEBABS", 
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800",
    description: "Our signature blend of succulent meat and a secret royal spice mix, grilled to perfection."
  },
  
  // BIRYANI
  { 
    name: "Chicken Dum Biryani", 
    price: "900 Rs.", 
    category: "BIRYANI", 
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800",
    description: "Aromatic long-grain basmati rice layered with slow-cooked spicy chicken in the traditional 'Dum' style."
  },
  { 
    name: "Chicken Lucknowi Biryani", 
    price: "900 Rs.", 
    category: "BIRYANI", 
    image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800",
    description: "A delicate, mildly spiced Awadhi biryani known for its subtle sweetness and incredible fragrance."
  },
  { 
    name: "Mutton Dum Biryani", 
    price: "1500 Rs.", 
    category: "BIRYANI", 
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800",
    description: "Tender, succulent pieces of mutton slow-cooked with basmati rice and hand-picked Lucknowi spices."
  },
  { 
    name: "Mutton Mandi", 
    price: "1500 Rs.", 
    category: "BIRYANI", 
    image: "https://images.unsplash.com/photo-1603532648955-0393e01c8a64?auto=format&fit=crop&q=80&w=800",
    description: "Traditional Arabic-style mutton served over fragrant smoked rice, garnished with almonds and raisins."
  },

  // DESSERTS
  { 
    name: "Gulab Jamun", 
    price: "20 Rs.", 
    category: "DESSERTS", 
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=800",
    description: "Classic deep-fried milk solid balls soaked in a warm, fragrant saffron syrup."
  },
  { 
    name: "Shahi Tukda", 
    price: "70 Rs.", 
    category: "DESSERTS", 
    image: "https://images.unsplash.com/photo-1528975612650-6e545da7907f?auto=format&fit=crop&q=80&w=800",
    description: "Slices of double roti fried in pure ghee, topped with rabri and garnished with slivered pistachios."
  },
  { 
    name: "Gajar Halwa", 
    price: "500 Rs.", 
    category: "DESSERTS", 
    image: "https://images.unsplash.com/photo-1511210134057-0466487e677c?auto=format&fit=crop&q=80&w=800",
    description: "Rich, slow-cooked carrot pudding made with milk, khoya, and generous amounts of dry fruits."
  },

  // FRY ITEMS
  { 
    name: "Chicken Pakoda", 
    price: "800 Rs.", 
    category: "FRY ITEMS", 
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800",
    description: "Street-style crispy chicken cubes deep-fried with a punchy ginger-garlic and spice coating."
  },
  { 
    name: "Chicken Koliwada", 
    price: "800 Rs.", 
    category: "FRY ITEMS", 
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=800",
    description: "Spicy, deep-fried chicken cubes with a hint of carom seeds, served with a tangy chutney."
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");
    
    await Dish.deleteMany({});
    console.log("Cleared existing dishes");
    
    await Dish.insertMany(dishes);
    console.log("Seeded dishes successfully");
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
