/* curd operations on cart */
const CCL_CART = {
  items: [],

  addItem(productId) {
    const product = CCL_DATA.merch.find((item) => item.id === productId);
    if (!product) return;

    const existing = this.items.find((entry) => entry.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({ ...product, qty: 1 });
    }

    this.updateUI();
    CCL_UI.showToast(`Added ${product.name} to cart`);
  },

  removeItem(productId) {
    this.items = this.items.filter((entry) => entry.id !== productId);
    this.updateUI();
  },

  clear() {
    this.items = [];
    this.updateUI();
  },

  getTotalCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  getTotalAmount() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  updateUI() {
    const countEl = document.getElementById("cartCount");
    const listEl = document.getElementById("cartItemsList");
    const totalEl = document.getElementById("cartTotal");

    if (countEl) countEl.textContent = this.getTotalCount();
    if (totalEl) totalEl.textContent = `₹${this.getTotalAmount().toLocaleString("en-IN")}`;

    if (!listEl) return;
    if (this.items.length === 0) {
      listEl.innerHTML = `<p style="color:#64748b; text-align:center; padding:20px 0;">Your merch bag is empty.</p>`;
      return;
    }

    listEl.innerHTML = this.items
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:0.82rem; color:#64748b;">Qty: ${item.qty} × ₹${item.price}</div>
          </div>
          <button type="button" class="pill" onclick="CCL_CART.removeItem('${item.id}')">Remove</button>
        </div>
      `
      )
      .join("");
  }
};