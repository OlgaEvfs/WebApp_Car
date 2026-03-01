# Car Diagnostics Web Application

A modern, full-stack web application designed for a Car Diagnostics service. This project features a modular frontend architecture, a robust Node.js backend, and a comprehensive suite of unit tests.

## 🚗 Project Overview

This platform allows users to explore various automotive diagnostic services, calculate service costs based on vehicle parameters, and book appointments via interactive contact forms. It also includes a secure administrative panel for managing service listings.

## ✨ Key Features

- **Dynamic Service Cards:** Automatically rendered from a MongoDB database with optimized lazy loading.
- **Interactive Cost Calculator:** Calculates diagnostic prices based on vehicle type (SUV/Passenger), engine volume, and vehicle age.
- **Service Tabs:** A clean interface to switch between different diagnostic categories.
- **Promotion Timer:** A countdown timer for special offers and discounts.
- **Image Slider:** An interactive showcase of services with automated index tracking.
- **Validated Contact Forms:** Client-side validation for names and phone numbers to ensure high-quality leads.
- **Admin Dashboard:** Secure CRUD operations for managing the "Popular Services" section.

## 🛠 Tech Stack

### Frontend
- **JavaScript (ES6+):** Modular architecture.
- **Webpack & Babel:** For bundling and cross-browser compatibility.
- **Vanilla CSS:** Custom styling with a focus on performance and dark-themed aesthetics.

### Backend
- **Node.js & Express:** RESTful API and static file serving.
- **MongoDB & Mongoose:** NoSQL database for service data and client requests.
- **Express-Session:** Secure administrative authentication.

### Testing & Quality
- **Jest:** Comprehensive unit testing suite.
- **Babel-Jest:** Integration for testing ES6 modules.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local instance or Atlas URI)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd WebApp_Car
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```env
   MONGO_URL=your_mongodb_connection_string
   ```

### Running the Application

- **Start the Server:**
  ```bash
  npm start
  ```
  The app will be available at `http://localhost:3001`.

- **Build Frontend:**
  ```bash
  npx webpack
  ```

## 🧪 Testing

The project is covered by **24 unit tests** focusing on core business logic.

### Running Tests
To execute the full test suite using Jest:
```bash
npm test
```

### Coverage Areas
- **Calculator Logic:** Verification of price formulas and coefficients.
- **Timer Functionality:** Correct date calculations and formatting.
- **Slider Navigation:** Edge-case handling for slide indexing.
- **Form Validation:** Regex-based validation for phone numbers and names.
- **Network Services:** Mocked API requests for error handling and data retrieval.
- **Backend Security:** Middleware authentication checks.

## ⚡ Performance Optimizations

- **Image Optimization:** All Unsplash images are width-constrained (w=400) to reduce payload.
- **Font Loading:** Google Fonts are loaded via HTML `<link>` tags instead of CSS `@import` for parallel downloading.
- **Lazy Loading:** Native browser lazy loading is implemented for service cards.
- **Bundle Optimization:** Webpack is configured for production-ready minification.

## 📂 Project Structure

- `/js/modules`: Individual UI component logic.
- `/js/services`: API communication layer.
- `/admin`: Administrative panel files.
- `/css`: Stylesheets.
- `server.js`: Main backend entry point.
- `*.test.js`: Test suites for respective modules.

---
*Developed as a modern solution for automotive service providers.*
