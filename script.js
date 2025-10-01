document.addEventListener('DOMContentLoaded', () => {

  // --- Hamburger Menu Functionality ---
  const hamburger = document.getElementById('hamburger-menu');
  const navLinks = document.getElementById('nav-links');

  if (hamburger) {
      hamburger.addEventListener('click', () => {
          navLinks.classList.toggle('show');
      });
  }

  // --- Newsletter Subscription Form ---
  const subscribeForm = document.getElementById('subscribe-form');
  if (subscribeForm) {
      subscribeForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const emailInput = document.getElementById('subscribe-email');
          if (emailInput.value) {
              alert('Thank you for subscribing!');
              emailInput.value = '';
          } else {
              alert('Please enter your email address.');
          }
      });
  }

  // --- Customer Feedback Form (About Us Page) ---
  const feedbackForm = document.getElementById('feedback-form');
  if (feedbackForm) {
      feedbackForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const feedbackData = {
              name: document.getElementById('name').value,
              email: document.getElementById('email').value,
              message: document.getElementById('message').value,
              timestamp: new Date().toISOString()
          };

          // Save to localStorage
          let submissions = JSON.parse(localStorage.getItem('feedbackSubmissions')) || [];
          submissions.push(feedbackData);
          localStorage.setItem('feedbackSubmissions', JSON.stringify(submissions));

          alert('Thank you for your feedback!');
          feedbackForm.reset();
      });
  }

  // --- Shopping Cart Functionality ---
  const cartCountSpan = document.getElementById('cart-count');
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  const viewCartBtn = document.getElementById('view-cart-btn');
  const modal = document.getElementById('cart-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const cartItemsContainer = document.getElementById('cart-items');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const processOrderBtn = document.getElementById('process-order-btn');

  // Load cart from session storage
  let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

  const updateCartCount = () => {
      if (cartCountSpan) {
          cartCountSpan.textContent = cart.length;
      }
  };

  const saveCart = () => {
      sessionStorage.setItem('shoppingCart', JSON.stringify(cart));
      updateCartCount();
  };

  addToCartButtons.forEach(button => {
      button.addEventListener('click', (e) => {
          const card = e.target.closest('.product-card');
          const item = {
              id: card.dataset.id,
              name: card.dataset.name,
              price: parseFloat(card.dataset.price)
          };
          cart.push(item);
          saveCart();
          alert('Item added');
      });
  });

  const displayCartItems = () => {
      cartItemsContainer.innerHTML = '';
      if (cart.length === 0) {
          cartItemsContainer.innerHTML = '<p>Your cart is currently empty.</p>';
      } else {
          const cartList = document.createElement('ul');
          cart.forEach(item => {
              const listItem = document.createElement('li');
              listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
              cartList.appendChild(listItem);
          });
          cartItemsContainer.appendChild(cartList);
      }
  };

  if (viewCartBtn) {
      viewCartBtn.addEventListener('click', () => {
          displayCartItems();
          modal.style.display = 'block';
      });
  }

  if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => {
          modal.style.display = 'none';
      });
  }

  if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
          cart = [];
          saveCart();
          displayCartItems();
      });
  }
  
  if (processOrderBtn) {
      processOrderBtn.addEventListener('click', () => {
          if (cart.length > 0) {
              alert('Thank you for your order.');
              cart = [];
              saveCart();
              modal.style.display = 'none';
          } else {
              alert('Your cart is empty.');
          }
      });
  }

  // Close modal if clicked outside of it
  window.addEventListener('click', (e) => {
      if (e.target == modal) {
          modal.style.display = 'none';
      }
  });

  // Initial cart count on page load
  updateCartCount();
});

