document.addEventListener("DOMContentLoaded", () => {
 
  const cartButton = document.getElementById('cart-button');
  const cartPopover = document.getElementById('cart-popover');
  const closeBtn = cartPopover ? cartPopover.querySelector('.close-btn') : null;
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  let carrito = [];

  if (cartButton && cartPopover) {
    cartButton.addEventListener('click', () => {
      cartPopover.classList.toggle('d-none');
    });
  }
  if (closeBtn && cartPopover) {
    closeBtn.addEventListener('click', () => {
      cartPopover.classList.add('d-none');
    });
  }

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const img = btn.dataset.img;
      carrito.push({ name, price, img });
      renderCarrito();
    });
  });

  function renderCarrito() {
    if (!cartItems || !cartTotal) return;
    cartItems.innerHTML = "";
    let total = 0;
    carrito.forEach((item, index) => {
      total += item.price;
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex align-items-center justify-content-between';
      li.innerHTML = `
        <div class="d-flex align-items-center">
          <img src="${item.img}" alt="${item.name}" 
               style="width:40px;height:40px;object-fit:contain;margin-right:10px;">
          <div>
            <strong>${item.name}</strong><br>
            <span>${item.price} Bs</span>
          </div>
        </div>
        <button class="btn btn-sm btn-outline-danger remove-item" data-index="${index}">
          <i class="fas fa-trash"></i>
        </button>
      `;
      cartItems.appendChild(li);
    });
    cartTotal.textContent = `Total: ${total} Bs`;
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = btn.dataset.index;
        carrito.splice(index, 1);
        renderCarrito();
      });
    });
  }

  
  document.querySelectorAll('.paso-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('zoomed')) {
        card.classList.remove('zoomed');
        const extra = card.querySelector('.extra-text');
        if (extra) extra.remove();
        return;
      }
      document.querySelectorAll('.paso-card.zoomed').forEach(c => {
        c.classList.remove('zoomed');
        const extra = c.querySelector('.extra-text');
        if (extra) extra.remove();
      });
      card.classList.add('zoomed');
      const text = card.getAttribute('data-text');
      const extraText = document.createElement('p');
      extraText.className = 'extra-text';
      extraText.textContent = text;
      card.querySelector('.card-body').appendChild(extraText);
    });
  });

  document.querySelectorAll('.paso-card .card-img-top').forEach(img => {
    img.style.height = "220px";
    img.style.objectFit = "contain";
    img.style.padding = "10px";
  });

  
  
  const modeloSelect = document.getElementById("modelo-select");
  const uploadInput = document.getElementById("upload-estampado");
  const scaleRange = document.getElementById("scale-range");
  const opacityRange = document.getElementById("opacity-range");
  const guardarBtn = document.getElementById("guardar-diseno");

  const mochilaImg = document.getElementById("mochila-img");
  const estampadoPersonal = document.querySelector(".estampado-personal");
  const capas = document.querySelectorAll(".mochila-capa");
  const mochilaMask = document.querySelector(".mochila-mask");

  
  if (modeloSelect && mochilaImg) {
    modeloSelect.addEventListener("change", () => {
      const modelo = modeloSelect.value;
      mochilaImg.src = `recursos/${modelo}`;

      
      capas.forEach(capa => {
        capa.style.webkitMaskImage = `url('recursos/${modelo}')`;
        capa.style.maskImage = `url('recursos/${modelo}')`;
      });
      mochilaMask.style.webkitMaskImage = `url('recursos/${modelo}')`;
      mochilaMask.style.maskImage = `url('recursos/${modelo}')`;
    });
  }

  
  if (uploadInput && estampadoPersonal) {
    uploadInput.addEventListener("change", () => {
      const file = uploadInput.files[0];
      if (!file) return;
      if (file.type !== "image/png") {
        alert("Por favor sube un archivo PNG válido.");
        uploadInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        estampadoPersonal.style.backgroundImage = `url('${e.target.result}')`;
        estampadoPersonal.style.backgroundSize = "contain";
        estampadoPersonal.style.backgroundRepeat = "no-repeat";
        estampadoPersonal.style.backgroundPosition = "center";
        estampadoPersonal.style.opacity = 1;
      };
      reader.readAsDataURL(file);
    });
  }

  
  function aplicarControles() {
    if (!estampadoPersonal) return;
    const escala = scaleRange ? scaleRange.value : 100;
    const opacidad = opacityRange ? opacityRange.value : 100;
    estampadoPersonal.style.backgroundSize = `${escala}%`;
    estampadoPersonal.style.opacity = opacidad / 100;
  }
  if (scaleRange) scaleRange.addEventListener("input", aplicarControles);
  if (opacityRange) opacityRange.addEventListener("input", aplicarControles);
  aplicarControles();

  
  if (guardarBtn) {
    guardarBtn.addEventListener("click", () => {
      const diseno = {
        name: "Mochila personalizada",
        price: 300, 
        img: mochilaImg ? mochilaImg.src : "",
        modelo: modeloSelect ? modeloSelect.value : null,
        personalizado: uploadInput && uploadInput.files[0] ? uploadInput.files[0].name : null,
        escala: scaleRange ? scaleRange.value : null,
        opacidad: opacityRange ? opacityRange.value : null
      };
      carrito.push(diseno);
      renderCarrito();
      if (cartPopover && cartPopover.classList.contains('d-none')) {
        cartPopover.classList.remove('d-none');
      }
      alert("Tu diseño ha sido guardado y agregado al carrito.");
    });
  }
});

