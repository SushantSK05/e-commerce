# E-Commerce Website

A clean, modern e-commerce website built with HTML, CSS, and vanilla JavaScript.

## Features

- Product listing with search functionality
- Product details page
- Shopping cart with localStorage persistence
- Responsive design
- Loading states and error handling
- Toast notifications

## Project Structure

```
e-commerce/
├── index.html      # Home page with product listing
├── product.html    # Product details page
├── cart.html       # Shopping cart page
├── style.css       # Main stylesheet
├── app.js          # Main script for home page
├── product.js      # Script for product details
└── cart.js         # Script for cart functionality
```

## How to Run

### Option 1: Using Python (Recommended)

If you have Python installed:

1. Open a terminal in the project directory
2. Run: `python -m http.server 8000`
3. Open your browser and go to `http://localhost:8000`

### Option 2: Using Node.js

If you have Node.js installed:

1. Install a simple server: `npm install -g http-server`
2. Run: `http-server`
3. Open your browser and go to `http://localhost:8080`

### Option 3: VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"

## API Used

This project uses the [DummyJSON API](https://dummyjson.com/products) to fetch product data.

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Responsive Design)
- Vanilla JavaScript (ES6+)
- Fetch API
- localStorage for cart persistence

## Browser Support

Works in all modern browsers that support ES6 features and the Fetch API.