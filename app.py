from flask import Flask, render_template, jsonify, request
import random
import uuid
import webbrowser
import sys
from threading import Timer
from datetime import datetime

app = Flask(__name__)

# --- THE MODEL: Premium Mock Database ---
MENU_DATA = [
    {"id": 1, "name": "Double Truffle Burger", "price": 150, "category": "Burgers", "rating": 4.8, "icon": "🍔"},
    {"id": 2, "name": "Woodfire Margherita", "price": 250, "category": "Pizza", "rating": 4.9, "icon": "🍕"},
    {"id": 3, "name": "Creamy Alfredo Pasta", "price": 200, "category": "Pasta", "rating": 4.5, "icon": "🍝"},
    {"id": 4, "name": "Avocado Caesar Salad", "price": 120, "category": "Healthy", "rating": 4.7, "icon": "🥗"},
    {"id": 5, "name": "Spicy Korean Wings", "price": 180, "category": "Sides", "rating": 4.6, "icon": "🍗"},
    {"id": 6, "name": "Paneer Butter Masala", "price": 220, "category": "Indian", "rating": 4.9, "icon": "🥘"}
]

# This variable stores your choice from the CMD
LAUNCH_TARGET = "good"

# --- VIEW ROUTES ---

@app.route('/')
def home():
    # Automatically serves the version you chose in the terminal
    return render_template(f'{LAUNCH_TARGET}.html', menu=MENU_DATA)

@app.route('/bad')
def bad_design():
    return render_template('bad.html', menu=MENU_DATA)

@app.route('/good')
def good_design():
    return render_template('good.html', menu=MENU_DATA)


# --- API ROUTES ---

@app.route('/api/search', methods=['GET'])
def search_menu():
    query = request.args.get('q', '').lower()
    filtered = [item for item in MENU_DATA if query in item['name'].lower() or query in item['category'].lower()]
    return jsonify(filtered)

@app.route('/api/checkout', methods=['POST'])
def checkout():
    data = request.json
    items = data.get('items', [])
    if not items:
        return jsonify({"error": "Empty cart"}), 400

    subtotal = sum(item['price'] for item in items)
    delivery_fee = random.randint(20, 45)
    
    return jsonify({
        "status": "success",
        "order_id": str(uuid.uuid4())[:8].upper(),
        "total": subtotal + delivery_fee,
        "eta": f"{random.randint(15, 40)} mins"
    })

# --- TERMINAL SELECTION & AUTO-OPEN LOGIC ---

def open_browser():
    # Opens the browser to the local server
    webbrowser.open_new('http://127.0.0.1:5000/')

if __name__ == '__main__':
    # 1. Ask for the choice in the Terminal FIRST
    print("\n" + "="*30)
    print(" CSAI2200 HCI PROJECT SELECTOR")
    print("="*30)
    print("1. Type 'good' for Optimized Design")
    print("2. Type 'bad' for Failed Redesign")
    
    choice = input("\nEnter your choice: ").strip().lower()
    
    if choice in ['good', 'bad']:
        LAUNCH_TARGET = choice
        print(f"\n✅ Launching {LAUNCH_TARGET.upper()} UI...")
        
        # 2. Start timer to open browser
        Timer(1, open_browser).start()
        
        # 3. Run Flask
        app.run(debug=True, port=5000, use_reloader=False)
    else:
        print("\n❌ Invalid input. Please run again and type 'good' or 'bad'.")
        sys.exit()