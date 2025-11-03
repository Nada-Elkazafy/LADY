 const sampleProducts = [
      { id: 1, name: "Lip Glowy Balm LANEIGE", price: 120, quantity: 1, img: "Lip Glowy Balm LANEIGE.webp" },
      { id: 2, name: "DIOR", price: 250, quantity: 2, img: "DIOR face.webp" },
      { id: 3, name: "Lip Glowy Balm LANEIGE", price: 400, quantity: 1, img: "Lip Glowy Balm LANEIGE.webp" },
      { id: 4, name: "ILIA", price: 545, quantity: 2, img: "ILIA face.webp" },
      { id: 6, name: "Hair Goal Concentrate", price: 898, quantity: 1, img: "Hair Goal Concentrate.webp" },
      { id: 7, name: "Cream Eyeshadow ILIA", price: 600, quantity: 2, img: "Cream Eyeshadow ILIA eye.webp" },
      { id: 8, name: "LYS Beauty", price: 900, quantity: 1, img: "LYS Beauty face.webp" },
      { id: 9, name: "Armani Beauty Eye Tint", price: 600, quantity: 2, img: "Armani Beauty Eye Tint eye.webp" },
      { id: 10, name: "Lip Liner SEPHORA COLLECTION", price: 500, quantity: 1, img: "Lip Liner SEPHORA COLLECTION.avif" },
      { id: 11, name: "MILK MAKEUP", price: 478, quantity: 2, img: "MILK MAKEUP face.webp" },
    ];

    const cartItemsContainer = document.getElementById("cart-items");
    const totalPriceElement = document.getElementById("total-price");

    function updateTotal() {
      let total = 0;
      sampleProducts.forEach(p => {
        total += p.price * p.quantity;
      });
      totalPriceElement.textContent = total + "";
    }

    function renderCart() {
      cartItemsContainer.innerHTML = "";
      sampleProducts.forEach(product => {
        const item = document.createElement("div");
        item.className = "cart-item";
        item.innerHTML =` 
          <img src="${product.img}" alt="${product.name}" />
          <div class="item-info">
            <h4>${product.name}</h4>
            <p>${product.price} EGP</p>
          </div>
          <div class="item-controls">
            <button onclick="changeQty(${product.id}, -1)">-</button>
            <span>${product.quantity}</span>
            <button onclick="changeQty(${product.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeItem(${product.id})">❌</button>
          </div>
        `;
        cartItemsContainer.appendChild(item);
      });
      updateTotal();
    }
    function changeQty(id, delta) {
      const product = sampleProducts.find(p => p.id === id);
      if (!product) return;
      product.quantity += delta;
      if (product.quantity < 1) product.quantity = 1;
      renderCart();
    }

    function removeItem(id) {
      const index = sampleProducts.findIndex(p => p.id === id);
      if (index !== -1) {
        sampleProducts.splice(index, 1);
        renderCart();
      }
    }

    // Start
    renderCart();