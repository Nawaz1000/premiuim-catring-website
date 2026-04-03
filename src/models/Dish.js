import mongoose from 'mongoose';

const DishSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name for this dish.'],
    maxlength: [60, 'Name cannot be more than 60 characters'],
  },
  price: {
    type: String,
    required: [true, 'Please provide a price.'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category.'],
    enum: ['KEBABS', 'SEMI DRY ITEMS', 'BIRYANI', 'DESSERTS', 'ROLLS / SEEKH / TIKKA', 'FRY ITEMS'],
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL.'],
  },
  description: {
    type: String,
  },
}, { timestamps: true });

export default mongoose.models.Dish || mongoose.model('Dish', DishSchema);
