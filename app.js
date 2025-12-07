document.addEventListener('DOMContentLoaded', () => {

  
  

  

  
  const categoriesContainer = document.querySelector('.categories');
  const allBooks = document.querySelectorAll('.book-card');

  if (categoriesContainer && !categoriesContainer.querySelector('[data-category="All"]')) {
    const allCard = document.createElement('div');
    allCard.className = 'card';
    allCard.dataset.category = 'All';
    allCard.innerText = 'All';
    categoriesContainer.insertBefore(allCard, categoriesContainer.firstChild);
  }

  const updatedCategories = document.querySelectorAll('.categories .card');

  function clearActiveCategory() {
    updatedCategories.forEach(c => c.classList.remove('active'));
  }

  function showBooksByCategory(category) {
    allBooks.forEach(book => {
      const bookCat = book.dataset.category || '';
      book.style.display = (category === 'All' || bookCat === category) ? 'block' : 'none';
    });
  }

  updatedCategories.forEach(cat => {
    cat.addEventListener('click', () => {
      const selectedCategory = cat.dataset.category;
      if (!selectedCategory) return;
      clearActiveCategory();
      cat.classList.add('active');
      showBooksByCategory(selectedCategory);
    });
  });

  const first = document.querySelector('.categories .card[data-category="All"]') || document.querySelector('.categories .card');
  if (first) {
    first.classList.add('active');
    showBooksByCategory(first.dataset.category || 'All');
  }

 
  const reserveBtn = document.getElementById('reserve-now-btn');
  const reservationSection = document.getElementById('reservation');
  if (reserveBtn && reservationSection) {
    reserveBtn.addEventListener('click', () => {
      reservationSection.scrollIntoView({ behavior: 'smooth' });
      const firstInput = reservationSection.querySelector('input');
      if (firstInput) firstInput.focus();
    });
  }

  
  const reservationForm = document.querySelector('.reservation-section form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = reservationForm.querySelector('#name').value.trim();
      const email = reservationForm.querySelector('#email').value.trim();
      const book = reservationForm.querySelector('#book').value.trim();

      if (!name || !email || !book) {
        alert('Ju lutem plotësoni të gjitha fushat.');
        return;
      }

      const successMsg = document.createElement('p');
      successMsg.className = 'reservation-success';
      successMsg.innerText = `Libri juaj "${book}" është rezervuar me sukses, ${name}!`;
      reservationForm.appendChild(successMsg);

      setTimeout(() => {
        reservationForm.reset();
        successMsg.remove();
      }, 5000);
    });
  }

});
