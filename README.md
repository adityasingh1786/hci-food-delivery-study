# 🍔 HCI Comparative Study: Food Delivery UX Analysis

Developed for the **CSAI2200 Human-Computer Interaction** course, this project is a functional Flask application designed to demonstrate the impact of UI/UX decisions on user experience. It features two distinct interfaces—"Good" and "Bad"—to highlight common design pitfalls versus industry best practices.

## 🎯 Project Objective
To analyze user behavior and efficiency when interacting with two different design philosophies:
* **The "Good" UI:** Focuses on visibility of system status, aesthetic and minimalist design, and high accessibility.
* **The "Bad" UI:** Simulates a "failed redesign" with poor navigation, low contrast, or confusing layouts to test user frustration and error rates.

## 🚀 Key Features
* **Dual-Target Launch:** A unique terminal-based selector that allows the evaluator to choose which UI version to boot (`good` vs `bad`).
* **Dynamic Mock Menu:** A premium database of items (Burgers, Pizza, Indian, etc.) with real-time price and rating data.
* **Search API:** Functional search endpoint to filter menu items by category or name.
* **Simulated Checkout:** A POST-based checkout system that generates unique Order IDs, calculates random delivery fees, and provides dynamic ETAs.
* **Automated Workflow:** Built-in logic to automatically open the browser to the local server upon successful launch.

## 🛠️ Tech Stack
* **Backend:** Python (Flask)
* **Frontend:** HTML5 (Jinja2 Templates), CSS3, JavaScript
* **Core Logic:** Threading (for auto-launch), UUID generation, and JSON API handling.

## 📥 How to Run

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/hci-food-comparison.git](https://github.com/your-username/hci-food-comparison.git)
   cd hci-food-comparison
