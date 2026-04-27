# Sakrai✰ x 2Fly

> Streetwear Redefined | Exclusive drops. Limited stock. Preorder now.

A modern e-commerce website for the Sakrai✰ x 2Fly clothing brand collaboration.

## 🚀 Features

- Responsive design (mobile, tablet, desktop)
- Product showcase with preorder functionality
- Dark theme optimized for streetwear aesthetic
- Accessible HTML/CSS with modern best practices
- Modular code structure (HTML, CSS, JS separated)

## 📁 Project Structure

```
S-krai-2FLY/
├── index.html              # Main HTML file
├── css/
│   ├── styles.css         # Main stylesheet
│   └── responsive.css     # Mobile/responsive styles
├── js/
│   ├── script.js          # Main JavaScript
│   └── preorder.js        # Preorder functionality
├── assets/
│   └── images/            # Product images (add your images here)
├── .gitignore             # Git ignore file
├── README.md              # This file
└── package.json           # Project metadata (optional)
```

## 🛠️ Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor or IDE (VS Code recommended)
- Git (optional)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sakraiskrabs-code/S-krai-2FLY.git
cd S-krai-2FLY
```

2. Open `index.html` in your browser:
```bash
open index.html  # macOS
start index.html # Windows
```

Or use a local server:
```bash
python -m http.server 8000
# Visit http://localhost:8000
```

## 📸 Adding Product Images

### Option 1: Use Cloud Hosting (Recommended)
1. Upload images to [Imgbb](https://imgbb.com) or [Cloudinary](https://cloudinary.com)
2. Copy the image URL
3. Replace placeholder URLs in `index.html`

### Option 2: Store Locally
1. Add images to `assets/images/` folder
2. Update image paths in HTML:
```html
<img src="./assets/images/graphic-tee.jpg" alt="Graphic Tee">
```

## 🔧 Customization

### Update Brand Colors
Edit `css/styles.css` and modify the color variables:
```css
:root {
  --primary-color: #fff;
  --secondary-color: #000;
  --accent-color: #333;
}
```

### Add New Products
Add new product cards in `index.html`:
```html
<div class="product">
  <img src="IMAGE_URL" alt="Product Name">
  <h3>Product Name</h3>
  <p>₦PRICE</p>
  <button class="preorder-btn" data-product="Product Name">Preorder</button>
</div>
```

### Update Pricing
Modify the price in each product card:
```html
<p class="price">₦25,000</p>
```

## 🚢 Deployment

### GitHub Pages
1. Go to repository Settings → Pages
2. Select `main` branch as source
3. Your site will be live at: `https://sakraiskrabs-code.github.io/S-krai-2FLY/`

### Other Platforms
- **Netlify:** Connect your GitHub repo for auto-deployment
- **Vercel:** Drag & drop or connect GitHub
- **Firebase Hosting:** Deploy using Firebase CLI

## 📋 Future Enhancements

- [ ] Integrate backend for order processing
- [ ] Add shopping cart functionality
- [ ] Implement user authentication
- [ ] Add product filtering/search
- [ ] Email notification system
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Product inventory management
- [ ] Admin dashboard

## 🤝 Contributing

Contributions are welcome! Please:
1. Create a new branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Team

- **Sakrai✰** - Co-founder
- **2Fly** - Co-founder

## 📞 Contact

For inquiries:
- Email: [Add your email]
- Instagram: [@sakrai2fly](https://instagram.com)
- Twitter: [@sakrai2fly](https://twitter.com)

---

**Last Updated:** April 27, 2026
