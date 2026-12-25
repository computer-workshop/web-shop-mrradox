Radox Studio 🎮

IUST Programming Workshop — Web Development Project

Project Information

Store Name: Radox Studio

Store Type: Gaming Equipment and Computer Accessories Store

Developer Name: Ashkan Barzegar

Student ID: 405400007

Course: Programming Workshop

Instructor: Dr. Davoud Abadi Farahani

Project Description

Radox Studio is a responsive online store for gaming equipment and computer accessories, developed using HTML, CSS, and JavaScript as a two-phase university programming workshop project.

Live Demo

Visit Radox Studio

Features

Phase 1 — HTML & CSS

Semantic HTML structure

Responsive homepage design

Product categories and product cards

Special offers and featured products

About Us and Contact sections

Responsive navigation and footer

Phase 2 — JavaScript

Hamburger navigation menu

Dynamic shopping cart

Add products to cart

Increase and decrease product quantities

Remove products from cart

Automatic subtotal calculation

Shipping cost calculation

Free shipping for orders above 10,000,000 Toman

Product details modal

Checkout and form validation

Order registration

Order history page

LocalStorage persistence

In-page notifications

Technologies

HTML5

CSS3

JavaScript (Vanilla JavaScript)

DOM Manipulation

LocalStorage

Git

GitHub

GitHub Pages

LocalStorage Structure

The project uses browser LocalStorage to persist shopping cart and order information.

Shopping Cart

Storage Key: radox-cart

Cart data includes:

id: Product identifier

name: Product name

description: Product description

price: Product price

image: Product image path

quantity: Selected quantity

Order History

Storage Key: radox-orders

Each order includes:

id: Unique order identifier

date: Order registration date

items: Ordered products

subtotal: Products total price

shipping: Shipping cost

total: Final order amount

Project Structure

web-shop-mrradox/
│
├── index.html
├── products.html
├── cart.html
├── orders.html
├── README.md
├── Report.pdf
│
├── css/
│   ├── style.css
│   ├── cart.css
│   └── orders.css
│
├── js/
│   └── script.js
│
└── images/
    ├── accessories.jpg
    ├── chair.jpg
    ├── gamepad.png
    ├── headset.jpeg
    ├── keybourd.jpg
    ├── mecanickeyboard.png
    ├── microphone.jpg
    ├── monitor.jpg
    ├── mous.jpeg
    ├── mouspad.jpg
    └── razermous.jpg

Installation and Usage

Clone the repository:

git clone https://github.com/computer-workshop/web-shop-mrradox.git

Open the project folder in Visual Studio Code.

Install the Live Server extension.

Open index.html using Live Server.

Deployment

The project is deployed using GitHub Pages.

Live Website:

https://computer-workshop.github.io/web-shop-mrradox/

Important Note

The checkout process is a demonstration only. No real payment gateway or online transaction is connected.

LocalStorage data is stored locally in the user's browser.

Developer

Radox Studio — Programming Workshop Project

Fall 1405
## Final Report

The final project report is available in `Report.pdf` and summarizes the implementation, features, testing, Git workflow, and deployment.
