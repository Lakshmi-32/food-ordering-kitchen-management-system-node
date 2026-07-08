# Online Food Ordering & Kitchen Management System

## 📖 Overview

The Online Food Ordering & Kitchen Management System is a backend application developed using only Node.js built-in modules. It allows customers to place food orders, stores order details in files, generates unique Order IDs, searches orders, streams reports, displays system information, performs DNS lookups, demonstrates Buffer, Assert, Util, Timers, and Readline modules, and handles errors gracefully.

This project was built to strengthen understanding of Node.js core modules without using external libraries or frameworks.

---

## ✨ Features

- Home Page
- Place Food Orders
- Generate Unique Order IDs
- Store Orders in Files
- View All Orders
- Search Orders by Order ID
- Download Order Reports using Streams
- Display System Information
- Domain IP Lookup
- Buffer Encoding & Decoding
- Assertion Demonstration
- Utility Module Demonstration
- Readline CLI Demonstration
- Event Handling
- Delayed & Repeated Timers
- Activity Logging
- Backup Creation
- Error Handling
- 404 Route Handling

---

## 🛠 Built-in Modules Used

- http
- url
- path
- fs
- stream
- events
- os
- dns
- timers
- crypto
- buffer
- assert
- util
- readline

---

## 📁 Project Structure

```
FoodOrderingSystem/
│
├── app.js
├── routes/
│   ├── orders.js
│   ├── system.js
│   └── utility.js
│
├── services/
│   ├── orderService.js
│   ├── dnsService.js
│   └── reportService.js
│
├── data/
├── logs/
├── backups/
│
├── README.md
├── .gitignore
├── package.json
└── package-lock.json
```

---

## 🚀 Installation

```bash
npm install
```

---

## ▶️ Run the Application

```bash
node app.js
```

Server:

```
http://localhost:3000
```

---

## 🌐 Available Routes

| Route | Description |
|--------|-------------|
| `/` | Home Page |
| `/order?customer=Lakshmi&food=Biryani&qty=2` | Place Order |
| `/orders` | View All Orders |
| `/search?id=<OrderID>` | Search Order |
| `/report` | Download Order Report |
| `/system` | View System Information |
| `/domain?name=google.com` | Domain Lookup |
| `/buffer?text=hello` | Buffer Demonstration |
| `/assert` | Assertion Demo |
| `/util` | Utility Demo |

---

## 🎯 Learning Outcomes

Through this project I learned:

- Building HTTP servers in Node.js
- Handling URL query parameters
- Creating modular applications
- Reading and writing files
- Streaming files efficiently
- Working with custom events
- Generating unique IDs using Crypto
- Performing DNS lookups
- Using Buffers
- Implementing Assertions
- Working with Utility functions
- Building CLI applications with Readline
- Managing timers
- Organizing backend projects professionally

---

## 👨‍💻 Technologies

- Node.js
- JavaScript (ES Modules)
- Node.js Built-in Modules

---

## 📌 Author

**Ganga Varalakshmi Kummari**