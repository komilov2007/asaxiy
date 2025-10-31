const container = document.getElementById('productAsaxiy');

fetch('https://68fa0502ef8b2e621e7e795f.mockapi.io/api/products')
  .then((res) => res.json())
  .then((data) => {
    container.innerHTML = '';

    data.forEach((item) => {
      container.innerHTML += `
        <div class="card bg-white shadow rounded-lg p-4 text-center">
          <img src="${item.image}" alt="${item.name}" class="w-full h-40 object-contain mb-2">
          <h3 class="font-semibold text-sm">${item.name}</h3>
          <p class="text-blue-600 font-bold price">${item.price} so‘m</p>
          <p class="text-gray-500 rate">${item.rate}</p>
          <button class="btnBasket mr-[10%] bg-blue-600 text-white py-1 px-3 rounded mt-2">Sotib olish</button><i class="fa-regular fa-heart heart text-lg"></i>
        </div>
      `;
    });
    const btnBasket = document.querySelectorAll('.btnBasket');
    btnBasket.forEach((btnBasket) => {
      btnBasket.addEventListener('click', () => {
        if (btnBasket.textContent === 'Sotib olish') {
          btnBasket.textContent = 'Savat ichida';
          btnBasket.style.backgroundColor = 'rgb(1, 1, 94)';
        } else {
          btnBasket.textContent = 'Sotib olish';
          btnBasket.style.backgroundColor = 'blue';
        }
      });
    });

    const btns = document.querySelectorAll('.btnBasket');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.card');
        if (!card) return;

        const name = card.querySelector('h3')?.textContent || 'Noma’lum nom';
        const price = card.querySelector('.price')?.textContent || '0 so‘m';
        const rate = card.querySelector('.rate')?.textContent || '—';

        let basket = JSON.parse(localStorage.getItem('basket')) || [];
        basket.push({ name, price, rate });
        localStorage.setItem('basket', JSON.stringify(basket));

        btn.textContent = 'Savat ichida';
        btn.disabled = true;

        console.log('Qo‘shildi:', { id, name, price, rate, image });
      });
    });
  })
  .catch((error) => console.log('xatolik:', error));
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    if (!card) return;

    const name = card.querySelector('h3')?.textContent || 'Noma’lum nom';
    const price = card.querySelector('.price')?.textContent || '0 so‘m';
    const rate = card.querySelector('.rate')?.textContent || '—';
    const image = card.querySelector('img')?.src || './image/blender.png';
    const product = { name, price, rate, image };

    let basket = JSON.parse(localStorage.getItem('basket')) || [];

    const alreadyIn = basket.some((x) => x.name === name);
    if (!alreadyIn) {
      basket.push(product);
      localStorage.setItem('basket', JSON.stringify(basket));
      console.log('Qo‘shildi:', product);
    }

    btn.textContent = 'Savat ichida';
    btn.style.backgroundColor = 'rgb(1, 1, 94)';
    btn.disabled = true;
  });
});
