// A global array to hold the user's cart items
let cart = [];

/* =========================================
   UI ENHANCEMENT: Toast Notifications
   ========================================= */

// Replaces ugly alerts with a modern "toast" popup
function showNotification(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style = `
        position: fixed; top: 20px; right: 20px; 
        background: ${type === 'success' ? '#00b386' : '#101820'};
        color: white; padding: 16px 24px; border-radius: 16px;
        font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1); z-index: 9999;
        transform: translateY(-20px); opacity: 0; transition: all 0.3s ease;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateY(-20px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* =========================================
   CORE FUNCTIONS (Adding to Cart)
   ========================================= */

function addToCart(id, name, price, isGoodDesign) {
    cart.push({ id, name, price });

    if (isGoodDesign) {
        updateGoodCartUI();
        // HCI Principle: Feedback (Immediate and Delightful)
        showNotification(`✅ Added ${name} to your tray!`);
    } else {
        // HCI Failure: Zero Feedback
        console.log("Item added secretly. User has no idea what happened.");
    }
}

function updateGoodCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    if (cartCount && cartTotal) {
        // Adding a small "pop" animation when count changes
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => cartCount.style.transform = 'scale(1)', 200);

        cartCount.innerText = cart.length;
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotal.innerText = `₹${total}`;
    }
}

/* =========================================
   API COMMUNICATION (Search & Checkout)
   ========================================= */

async function searchMenu() {
    const query = document.getElementById('search-input').value;
    
    try {
        const response = await fetch(`/api/search?q=${query}`);
        const items = await response.json();
        const grid = document.getElementById('menu-grid');
        
        if (!grid) return;
        grid.innerHTML = ''; 

        items.forEach(item => {
            // Using the new 'icon' field from app.py
            grid.innerHTML += `
                <div class="good-card">
                    <div class="item-icon">${item.icon || '🍴'}</div>
                    <h3>${item.name}</h3>
                    <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 10px;">
                        ${item.category} | ${item.rating} ⭐
                    </p>
                    <p class="good-price">₹${item.price}</p>
                    <button class="good-btn" onclick="addToCart(${item.id}, '${item.name}', ${item.price}, true)">
                        Add to Tray
                    </button>
                </div>
            `;
        });
    } catch (error) {
        console.error("Search failed:", error);
    }
}

async function checkout(isGoodDesign) {
    if (cart.length === 0) {
        if (isGoodDesign) showNotification("Your cart is empty!", "error");
        return;
    }

    if (!isGoodDesign) {
        const confirmBox = window.confirm("SYSTEM WARNING: Proceed to payment?");
        if (!confirmBox) return;
    }

    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: cart })
        });

        const data = await response.json();

        if (data.status === 'success') {
            if (isGoodDesign) {
                // Showing a clean summary instead of a simple alert
                alert(`✨ ORDER CONFIRMED!\n\nID: ${data.order_id}\nTotal: ₹${data.total}\nETA: ${data.eta}`);
            } else {
                alert("Order done."); 
            }
            
            cart = []; 
            if (isGoodDesign) updateGoodCartUI();
        }
    } catch (error) {
        console.error("Checkout error:", error);
    }
}