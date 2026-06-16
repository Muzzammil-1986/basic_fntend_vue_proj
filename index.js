const { createApp } = Vue;

createApp({
  data() {
    return {
      scrolled: false,
      navOpen: false,
      activeCategory: 'Starters',
      reserved: null,
      form: {
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '',
        phone: '',
        requests: ''
      },
      categories: ['Starters', 'Main Course', 'Desserts', 'Beverages'],
      menuItems: [
        { cat: 'Starters', name: 'Truffle Bruschetta', price: 14, desc: 'Toasted sourdough with wild mushrooms, truffle oil, and aged parmesan.', icon: 'fas fa-bread-slice' },
        { cat: 'Starters', name: 'Calamari Fritti',     price: 16, desc: 'Crispy squid with lemon aioli, cherry peppers, and fresh herbs.', icon: 'fas fa-shrimp' },
        { cat: 'Starters', name: 'Caesar Supreme',      price: 13, desc: 'Romaine, house-made caesar, croutons, and shaved grana padano.', icon: 'fas fa-carrot' },
        { cat: 'Starters', name: 'Carpaccio di Manzo',  price: 19, desc: 'Thinly sliced beef tenderloin with arugula, capers, and parmesan.', icon: 'fas fa-drumstick-bite' },
        { cat: 'Starters', name: 'Roasted Beet Salad',  price: 15, desc: 'Golden beets, goat cheese, candied walnuts, balsamic reduction.', icon: 'fas fa-carrot' },
        { cat: 'Main Course', name: 'Filet Mignon',     price: 42, desc: '8oz prime filet, truffle mashed potatoes, seasonal vegetables.', icon: 'fas fa-drumstick-bite' },
        { cat: 'Main Course', name: 'Pan-Seared Salmon', price: 34, desc: 'Atlantic salmon, lemon beurre blanc, asparagus, herb rice.', icon: 'fas fa-fish' },
        { cat: 'Main Course', name: 'Herb Chicken',     price: 28, desc: 'Free-range half chicken, rosemary jus, roasted root vegetables.', icon: 'fas fa-drumstick-bite' },
        { cat: 'Main Course', name: 'Wild Mushroom Risotto', price: 26, desc: 'Arborio rice, porcini, truffle oil, aged parmesan.', icon: 'fas fa-seedling' },
        { cat: 'Main Course', name: 'Lamb Chops',       price: 46, desc: 'New Zealand rack of lamb, mint chimichurri, gratin dauphinois.', icon: 'fas fa-drumstick-bite' },
        { cat: 'Desserts', name: 'Tiramisu',            price: 12, desc: 'Classic Italian with mascarpone, espresso-soaked ladyfingers.', icon: 'fas fa-birthday-cake' },
        { cat: 'Desserts', name: 'Crème Brûlée',        price: 11, desc: 'Vanilla bean custard with caramelized sugar top.', icon: 'fas fa-cookie' },
        { cat: 'Desserts', name: 'Chocolate Lava Cake', price: 14, desc: 'Warm chocolate cake with molten center, vanilla gelato.', icon: 'fas fa-birthday-cake' },
        { cat: 'Desserts', name: 'Panna Cotta',         price: 10, desc: 'Berry coulis, fresh mint, and a touch of honey.', icon: 'fas fa-cookie' },
        { cat: 'Beverages', name: 'Espresso Martini',   price: 16, desc: 'Vodka, Kahlúa, fresh espresso, vanilla syrup.', icon: 'fas fa-wine-glass-alt' },
        { cat: 'Beverages', name: 'Signature Margarita', price: 15, desc: 'Patrón Silver, lime, agave, jalapeño-infused.', icon: 'fas fa-wine-glass-alt' },
        { cat: 'Beverages', name: 'Artisan Lemonade',   price: 8,  desc: 'Fresh-squeezed with lavender and honey.', icon: 'fas fa-lemon' },
        { cat: 'Beverages', name: 'Craft Beer Flight',  price: 14, desc: 'Four rotating local craft beers.', icon: 'fas fa-beer' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80', label: 'Fresh Salads' },
        { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80', label: 'Wood-Fired Pizza' },
        { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', label: 'Gourmet Bowls' },
        { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80', label: 'Fluffy Pancakes' },
        { src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', label: 'Artisan Desserts' },
        { src: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=600&q=80', label: 'Bar & Lounge' }
      ],
      testimonials: [
        { name: 'Sarah Mitchell', role: 'Food Critic', rating: 5, text: 'An extraordinary dining experience. The truffle risotto is simply divine, and the ambiance is unmatched.', avatar: 'https://i.pravatar.cc/100?img=1' },
        { name: 'James Chen', role: 'Regular Guest', rating: 5, text: 'We celebrated our anniversary here and it was perfect. The staff went above and beyond to make it special.', avatar: 'https://i.pravatar.cc/100?img=3' },
        { name: 'Elena Rodriguez', role: 'Chef & Restaurateur', rating: 4, text: 'Impeccable technique and presentation. You can taste the passion in every dish. A true gem in the city.', avatar: 'https://i.pravatar.cc/100?img=5' }
      ],
      timeSlots: ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM']
    };
  },
  computed: {
    filteredItems() {
      return this.menuItems.filter(i => i.cat === this.activeCategory);
    }
  },
  methods: {
    categoryIcon(cat) {
      const map = { 'Starters': 'fas fa-leaf', 'Main Course': 'fas fa-drumstick-bite', 'Desserts': 'fas fa-birthday-cake', 'Beverages': 'fas fa-wine-glass-alt' };
      return map[cat] || 'fas fa-utensils';
    },
    handleReserve() {
      this.reserved = { ...this.form };
    },
    resetForm() {
      this.reserved = null;
      this.form = { name: '', email: '', date: '', time: '', guests: '', phone: '', requests: '' };
    }
  },
  mounted() {
    window.addEventListener('scroll', () => {
      this.scrolled = window.scrollY > 40;
    });
  }
}).mount('#app');