# Airbnb-Inspired Hotel Listing UI 🏨✨

This project is a fully responsive **React + TailwindCSS** application that displays hotel cards inspired by Airbnb’s UI design.  
It uses **reusable components**, **local asset images**, **dynamic data**, and a **clean grid layout**.  
The project is lightweight, fast (thanks to Vite), and perfect for frontend practice and portfolio showcases.

![Preview Screenshot](./preview.png)

---

## 🔥 Project Overview

This project showcases a collection of hotel/stay listings similar to Airbnb.  
Each hotel card shows:

- Hotel image (loaded from local assets)
- Title of the stay
- Rating
- Location
- Price per night

The UI is built using:

- **React.js** → for component structure  
- **TailwindCSS** → for styling and responsive grid  
- **Array.map()** → to dynamically render multiple cards  
- **Local images** → stored in `src/assets/`  
- **Reusable component architecture** → `HotelCard.jsx`  

The entire project is structured cleanly so it is easy to extend (filters, search, sorting, API integration, etc.)

---

## 🚀 How to Run the Project

```bash
git clone https://github.com/your-username/airbnb-hotel-listing-ui.git
cd airbnb-hotel-listing-ui/list-ui
npm install
npm run dev
