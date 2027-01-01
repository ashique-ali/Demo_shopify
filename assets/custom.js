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

      const newMessage = document.querySelector('#discount_message_');
      const applied = (result.discount_codes || []).some(d => d.applicable && d.code.toLowerCase() === code.toLowerCase());

      newMessage.textContent = applied ? 'Coupon applied successfully!' : 'Invalid for this product';
      newMessage.style.color = applied ? 'green' : 'red';
      setTimeout(() => {
        if (applied) newMessage.textContent = '';
      }, 3000);
    });
});

// document.addEventListener('DOMContentLoaded', () => {
//   document.body.addEventListener('click', function (evt) {
//     const applyBtn = document.querySelector('#apply_discount_btn');
//     const codeInput = document.querySelector('#discount_code_');
//     const message = document.querySelector('#discount_message_');
//     // if(evt.target.id == 'apply_discount_btn'){
//       const code = codeInput.value.trim();
//       if (!code) {
//         message.textContent = 'Please enter a discount code.';
//         message.style.color = 'red';
//         return;
//       }

//       fetch(window.Shopify.routes.root + 'cart/update.js', {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           discount: code,
//           sections: ["cart-drawer"]
//         }),
//       })
//         .then(resp => resp.json())
//         .then(result => {
//           const parser = new DOMParser();
//           const html = parser.parseFromString(result.sections['cart-drawer'], 'text/html');
//           const oldDrawer = document.querySelector('cart-drawer');
//           const newDrawer = html.querySelector('cart-drawer');
//           if (oldDrawer && newDrawer) {
//             oldDrawer.innerHTML = newDrawer.innerHTML;
//           }
//         });
//     // }
//   });
// });

// infinite scrolling 

  // document.addEventListener("DOMContentLoaded", function() {
  //   var endlessScroll = new Ajaxinate({
  //     method: 'scroll', 
  //     container: '#product-grid',
  //     pagination: '#AjaxinatePagination'
  //   });
  // });


  