# 🌳 Green Earth by Sameul

A responsive web application for a global tree plantation campaign dedicated to fighting climate change. This platform allows users to browse different types of trees, add them to their cart, and contribute to planting trees worldwide.

## 🌟 Features

- **Browse Trees**: Explore a wide variety of trees available for plantation
- **Category Filtering**: Filter trees by different categories for easy navigation
- **Shopping Cart**: Add trees to your cart and manage your selections
- **Dynamic Pricing**: Real-time cart total calculation
- **Responsive Design**: Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices
- **Interactive UI**: Modern, clean interface built with Tailwind CSS and DaisyUI
- **Campaign Information**: Learn about the Green Earth initiative and its global impact

## 🚀 Live Demo

Visit the live website: [Green Earth](#)

## 📸 Screenshots

### Hero Section
The landing page features an inspiring call-to-action to plant trees and grow a future.

### Tree Selection
Browse through various tree categories and add your favorite trees to the cart.

### Impact Statistics
- **500K+** Trees Planted
- **120+** Communities Involved
- **30+** Countries Reached

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for structure
- **CSS3**: Custom styling
- **JavaScript (ES6+)**: Dynamic functionality and API integration
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **DaisyUI**: Component library for Tailwind CSS
- **Font Awesome**: Icon library for enhanced UI elements

## 📁 Project Structure

```
Green-Earth-by-Sameul/
│
├── index.html          # Main HTML file
├── Script/
│   └── script.js       # JavaScript functionality
├── assets/             # Images and media files
│   ├── about.png
│   ├── hero-leaf1.png
│   └── hero-leaf2.png
└── README.md           # Project documentation
```

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/sameul-hasan/Green-Earth-by-Sameul.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd Green-Earth-by-Sameul
   ```

3. **Open the project**
   - Simply open `index.html` in your web browser
   - Or use a live server extension in your code editor (VS Code, etc.)

## 💻 Usage

### Running Locally

No build process is required. Simply open `index.html` in any modern web browser:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Or just double-click index.html
```

Then navigate to `http://localhost:8000` in your browser.

## 🌐 API Integration

The project uses the Programming Hero Open API for tree data:

- **Categories Endpoint**: `https://openapi.programming-hero.com/api/categories`
- **All Plants**: `https://openapi.programming-hero.com/api/plants`
- **Plants by Category**: `https://openapi.programming-hero.com/api/category/{id}`

## 🎯 Key Functionalities

### Category Management
- Dynamic loading of tree categories from API
- Active state highlighting for selected categories
- "All Trees" option to view complete collection

### Shopping Cart
- Add trees to cart with a single click
- Remove items from cart
- Automatic total price calculation
- Empty cart state handling

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile navigation
- Adaptive grid layouts for different screen sizes

## 🌱 About the Campaign

Green Earth is a global tree plantation initiative with the following goals:

- **Restoration** of natural habitats
- **Improvement** of air quality
- **Support** for local communities
- **Combat** global warming and climate change

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute to this project:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add new feature'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Create a Pull Request

## 🐛 Bug Reports

If you discover any bugs, please create an issue on GitHub with detailed information about the bug and steps to reproduce it.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Sameul Hasan**

- GitHub: [@sameul-hasan](https://github.com/sameul-hasan)

## 🙏 Acknowledgments

- Tree data provided by [Programming Hero Open API](https://openapi.programming-hero.com)
- Icons from [Font Awesome](https://fontawesome.com)
- UI components from [DaisyUI](https://daisyui.com)
- Styling framework: [Tailwind CSS](https://tailwindcss.com)

---

<div align="center">
  <strong>🌍 Plant a Tree, Grow a Future 🌱</strong>
  <br>
  <em>Join our mission to plant 1 million trees and make the Earth greener for future generations.</em>
</div>
