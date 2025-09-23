let products = [];

    function login() {
      const role = document.getElementById("role").value;
      document.getElementById("login").classList.add("hidden");

      if (role === "vendedor") {
        document.getElementById("vendedorPanel").classList.remove("hidden");
      } else {
        document.getElementById("clientePanel").classList.remove("hidden");
        renderClientProducts();
      }
    }

    function addProduct() {
      const name = document.getElementById("productName").value;
      const price = document.getElementById("productPrice").value;
      const stock = document.getElementById("stockProduct").value;

      if (!name || !price || !stock) {
        alert("Completa todos los campos");
        return;
      }

      const id = Date.now();
      const product = { id, name, price,stock };
      products.push(product);

      document.getElementById("productName").value = "";
      document.getElementById("productPrice").value = "";
      document.getElementById("stockProduct").value = "";
      renderSellerProducts();
      renderClientProducts();
    }




    function renderSellerProducts() {
      const container = document.getElementById("sellerProducts");
      container.innerHTML = "";

      products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
          <div class="product-info">
            <strong>${p.name}</strong><br>
            Precio: $${p.price}
            Stock: ${p.stock}
          </div>
          <div class="qrcode" id="qrcode-${p.id}"></div>
        `;
        container.appendChild(div);

        new QRCode(document.getElementById(`qrcode-${p.id}`), {
          text: JSON.stringify(p),
          width: 80,
          height: 80
        });
      });
    }

    function renderClientProducts() {
      const container = document.getElementById("clientProducts");
      container.innerHTML = "";

      products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
          <div class="product-info">
            <strong>${p.name}</strong><br>
            Precio: $${p.price}
          </div>
        `;
        container.appendChild(div);
      });
    }