  let applybtn = document.querySelector('#apply_discount_btn');
  applybtn.addEventListener('click', function () {
    const code = document.querySelector('#discount_code_').value.trim();
    const message = document.querySelector('#discount_message_');

    if (!code) {
      message.textContent = 'Please enter a discount code.';
      message.style.color = 'red';
      return;
    }

    fetch(window.Shopify.routes.root + 'cart/update.js', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        discount: code,
        sections: ["cart-drawer"]
      }),
  })
    .then(resp => resp.json())
    .then(result => {

      // new: naya object banao.
      // DOMParser(): browser ka tool jo HTML text ko document mein badalta hai.
      // parseFromString: "string se parse karo", yani text padhkar document banao.
      // result.sections: result ke andar ka sections wala hissa.
      // ['cart-drawer']: usme se cart drawer ka HTML text. Naam mein - hai, isliye dot ki jagah bracket.
      // 'text/html': batata hai ki text HTML hai.

      const html = new DOMParser().parseFromString(result.sections['cart-drawer'], 'text/html');
      const oldDrawer = document.querySelector('cart-drawer');
      const newDrawer = html.querySelector('cart-drawer');
      if (oldDrawer && newDrawer) {
        oldDrawer.innerHTML = newDrawer.innerHTML;
      }
    });
});

// new code 

document.addEventListener('click', async function (evt) {
  if (evt.target.id !== 'apply_discount_btn') return;

  const code = document.querySelector('#discount_code_').value.trim();
  const message = document.querySelector('[id^="discount_message_"]');

  if (!code) {
    message.textContent = 'Please enter a discount code.';
    message.style.color = 'red';
    return;
  }

  // pehle se lage coupon (taaki wo hatein nahi)
  const cart = await fetch(window.Shopify.routes.root + 'cart.js').then(resp => resp.json());
  console.log("cartcart", cart);
  const oldCodes = (cart.discount_codes || []).filter(d => d.applicable).map(d => d.code);

  const result = await fetch(window.Shopify.routes.root + 'cart/update.js', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      discount: [...oldCodes, code].join(','),
      sections: ["cart-drawer"]
    }),
  }).then(resp => resp.json());

  const html = new DOMParser().parseFromString(result.sections['cart-drawer'], 'text/html');
  const oldDrawer = document.querySelector('cart-drawer');
  const newDrawer = html.querySelector('cart-drawer');
  if (oldDrawer && newDrawer) {
    oldDrawer.innerHTML = newDrawer.innerHTML;
  }

  // sirf galat code par message
  const applied = (result.discount_codes || []).some(d => d.applicable && d.code.toLowerCase() === code.toLowerCase());
  if (!applied) {
    const newMessage = document.querySelector('[id^="discount_message_"]');
    newMessage.textContent = 'Invalid for this product';
    newMessage.style.color = 'red';
  }
});