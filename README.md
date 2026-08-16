
# 🛒 CRUDS System

A lightweight **Product Management System** built with vanilla HTML, CSS, and JavaScript. Perform full **C**reate, **R**ead, **U**pdate, **D**elete, and **S**earch operations on products — all stored locally in the browser via `localStorage`.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Create** | Add new products with name, price, category, count, description, and image |
| **Read** | View all products displayed as responsive cards |
| **Update** | Edit any existing product's details in-place |
| **Delete** | Remove individual products or clear all products at once |
| **Search** | Real-time search filtering by product name |
| **Persistence** | Data is saved to `localStorage` — survives page refreshes |
| **Bulk Add** | Specify a count to add multiple copies of a product at once |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic page structure
- **CSS3** — Custom styling with smooth transitions and hover effects
- **JavaScript (ES6)** — DOM manipulation, CRUD logic, and localStorage API
- **Bootstrap 5.3** — Responsive grid layout and UI components
- **Font Awesome 7.3** — Icons for delete and edit actions

---

## 📁 Project Structure

```
CRUDS System/
├── fontawesome/              # Font Awesome library (local)
├── img                       # Product images
├── index.html                # Main HTML page
├── main.js                   # Core CRUDS logic
├── style.css                 # Custom styles
└── README.md                 # This file
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- No server or build tools required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/cruds-system.git
   ```
2. **Navigate to the project folder**
   ```bash
   cd cruds-system
   ```
3. **Open `index.html` in your browser**
   ```bash
   # macOS
   open index.html

   # Windows
   start index.html

   # Linux
   xdg-open index.html
   ```

> **Tip:** You can also use a VS Code extension like **Live Server** for hot-reloading during development.

---

## 📖 Usage

### Adding a Product
1. Fill in the product fields (name, price, category, count, description).
2. Select a product image from the `img/` folder.
3. Click **Add Product**.

### Editing a Product
1. Click the **Edit** button on any product card.
2. The form fields will populate with the product's current data.
3. Modify the fields as needed.
4. Click **Updated** to save your changes.

### Deleting a Product
- Click the **Delete** button on a specific product card to remove it.
- When more than one product exists, a **Remove All Items** button appears to clear everything.

### Searching
- Type in the search bar to filter products by name in real time.

---

## 💾 Data Storage

All product data is stored in the browser's `localStorage` under the key `X`. Data persists across page refreshes but is scoped to the browser and domain.

To manually clear all data, open the browser console and run:
```js
localStorage.clear();
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

Made with ❤️ by **Seif Elmasry**
