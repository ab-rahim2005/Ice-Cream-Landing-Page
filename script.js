(function() {
  // Helper for order buttons (demo)
  const orderBtns = document.querySelectorAll('.order-popular, .order-best');
  orderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const cardTitle = btn.closest('.ice-card')?.querySelector('h3')?.innerText || 'this treat';
      alert(`✨ Thanks! ${cardTitle} added to cart. (Demo experience — real order will be ready soon!)`);
    });
  });

  // promo button
  const promoBtn = document.getElementById('promoOrderBtn');
  if(promoBtn) {
    promoBtn.addEventListener('click', () => {
      alert(`🎉 Limited deal activated! Family pack (6 ice creams) for $18.99. Use code: TAMMYJOY at checkout!`);
    });
  }

  // subscribe discount logic (advanced + toast like)
  const subBtn = document.getElementById('subscribeBtn');
  const emailInput = document.getElementById('subEmail');
  const discountMsgDiv = document.getElementById('discountFeedback');

  function generateDiscountCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    let code = 'TAMMY';
    for(let i=0; i<5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  function showDiscountMessage(email, discountCode) {
    discountMsgDiv.style.display = 'inline-block';
    discountMsgDiv.innerHTML = `<i class="fas fa-gift"></i> Awesome ${email.split('@')[0]}! 🎁 Your 15% OFF code: <strong>${discountCode}</strong> applied at checkout. Hurry!`;
    discountMsgDiv.style.background = "#fff0e0";
    discountMsgDiv.style.color = "#b6450e";
    setTimeout(() => {
      if(discountMsgDiv) discountMsgDiv.style.opacity = '0.7';
    }, 8000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email);
  }

  subBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if(!email) {
      alert("🍦 Please enter your email address to receive discount!");
      return;
    }
    if(!isValidEmail(email)) {
      alert("🔁 Oops! Please provide a valid email (e.g., name@domain.com)");
      return;
    }
    const discountCode = generateDiscountCode();
    showDiscountMessage(email, discountCode);
    localStorage.setItem('tammy_discount_code', discountCode);
    emailInput.value = '';
    const subSection = document.querySelector('.subscribe-section');
    subSection.style.transform = 'scale(0.99)';
    setTimeout(() => { subSection.style.transform = ''; }, 150);
  });

  // explore btn smooth scroll to popular section
  const exploreBtn = document.getElementById('exploreBtn');
  if(exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      document.getElementById('popular').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  const subscribeNavBtn = document.getElementById('subscribeNavBtn');
  if(subscribeNavBtn) {
    subscribeNavBtn.addEventListener('click', () => {
      document.getElementById('subscribe').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // floating alert if discount already in storage
  window.addEventListener('load', () => {
    const savedCode = localStorage.getItem('tammy_discount_code');
    if(savedCode && discountMsgDiv && discountMsgDiv.style.display !== 'inline-block') {
      discountMsgDiv.style.display = 'inline-block';
      discountMsgDiv.innerHTML = `<i class="fas fa-tag"></i> Welcome back! Your discount code <strong>${savedCode}</strong> is still active. Use it now! 🍧`;
      discountMsgDiv.style.background = "#fdebd0";
      setTimeout(() => {
        if(discountMsgDiv) discountMsgDiv.style.opacity = '0.8';
      }, 5000);
    }
  });
})();