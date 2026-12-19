# web-shop-project
IUST Programming Workshop — Web Project (HTML/CSS + JavaScript)
# Radox Studio 🎮

A modern gaming equipment and computer accessories store built with HTML, CSS and JavaScript.

## About the Project

Radox Studio is a responsive online store designed for gaming equipment and computer accessories.

The project was developed as part of a Computer Workshop course.

## Features

- Responsive homepage design
- Product listing with dynamic rendering
- Shopping cart management
- Add and remove products
- Increase and decrease product quantities
- Automatic order subtotal calculation
- Shipping cost calculation
- Free shipping for orders above 10,000,000 Toman
- Checkout validation
- Order history
- LocalStorage data persistence
- In-page notifications
- Responsive design for mobile devices

## Technologies

- HTML5
- CSS3
- JavaScript
- Git
- GitHub

## LocalStorage Structure

The project uses LocalStorage to save shopping cart and order information.

### Shopping Cart

Storage key:

`radox-cart`

Each cart item contains:

- `id`: Product identifier
- `name`: Product name
- `description`: Product description
- `price`: Product price
- `image`: Product image or emoji
- `quantity`: Selected quantity

### Order History

Storage key:

`radox-orders`

Each order contains:

- `id`: Unique order identifier
- `date`: Order registration date
- `items`: Ordered products
- `subtotal`: Products total price
- `shipping`: Shipping cost
- `total`: Final order amount

## Installation and Usage

1. Clone the repository:

   `git clone https://github.com/computer-workshop/web-shop-mrradox.git`

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension.

4. Open `index.html` using Live Server.

## Project Structure

- `index.html` - Homepage
- `products.html` - Products page
- `cart.html` - Shopping cart
- `orders.html` - Order history
- `css/` - Stylesheets
- `js/script.js` - JavaScript functionality
- `images/` - Project images

## Important Note

The checkout feature is a demonstration only. No real payment gateway or online transaction is connected.

## Developer

Radox Studio - Computer Workshop Project