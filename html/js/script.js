
const $ = id => document.getElementById(id);

// CustomEase.create("LINEAR", "0,0,1,1");
// CustomEase.create("OUT_CUBIC", "0.215,0.61,0.355,1");

// Закомментируйте все обработчики с $('107_2555'), $('107_2583') и т.д.
// Оставьте только карусель в конце

// CustomEase.create("OUT_CUBIC", "0.215,0.61,0.355,1");


// FAQ Аккордеон
function toggleFaq(button) {
  const item = button.parentElement;
  const isOpen = item.classList.contains('open');
  
  // Закрыть все остальные (опционально — убрать если нужно несколько открытых)
  document.querySelectorAll('.faq-item').forEach(faq => {
    faq.classList.remove('open');
  });
  
  // Открыть/закрыть текущий
  if (!isOpen) {
    item.classList.add('open');
  }
}

// Маска для номера телефона
document.addEventListener('DOMContentLoaded', function() {
  const phoneInput = document.getElementById('phone-input');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, ''); // Убираем всё кроме цифр
    
    // Если начинается с 8, заменяем на 7
    if (value.startsWith('8')) {
      value = '7' + value.substring(1);
    }
    
    // Если не начинается с 7, добавляем 7
    if (value.length > 0 && !value.startsWith('7')) {
      value = '7' + value;
    }

    // Ограничиваем до 11 цифр (7 + 10 цифр номера)
    if (value.length > 11) {
      value = value.substring(0, 11);
    }

    // Форматируем: +7 (XXX) XXX-XX-XX
    let formatted = '';
    if (value.length > 0) {
      formatted = '+' + value[0];
    }
    if (value.length > 1) {
      formatted += ' (' + value.substring(1, 4);
    }
    if (value.length >= 4) {
      formatted += ') ';
    }
    if (value.length > 4) {
      formatted += value.substring(4, 7);
    }
    if (value.length > 7) {
      formatted += '-' + value.substring(7, 9);
    }
    if (value.length > 9) {
      formatted += '-' + value.substring(9, 11);
    }

    e.target.value = formatted;
  });

  // Запрещаем ввод букв и спецсимволов
  phoneInput.addEventListener('keypress', function(e) {
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete' && e.key !== 'Tab') {
      e.preventDefault();
    }
  });

  // При фокусе - если поле пустое, подставляем +7
  phoneInput.addEventListener('focus', function(e) {
    if (!e.target.value) {
      e.target.value = '+7 (';
    }
  });

  // При потере фокуса - если введено мало цифр, очищаем
  phoneInput.addEventListener('blur', function(e) {
    const digits = e.target.value.replace(/\D/g, '');
    if (digits.length < 11) {
      e.target.value = '';
    }
  });
});


// Показать сообщение
function showMessage(text, type) {
  const overlay = document.createElement('div');
  overlay.className = 'form-overlay show';
  document.body.appendChild(overlay);
  
  const message = document.createElement('div');
  message.className = `form-message show ${type}`;
  message.textContent = text;
  document.body.appendChild(message);
  
  // Закрытие по клику
  overlay.onclick = () => {
    overlay.remove();
    message.remove();
  };
  message.onclick = () => {
    overlay.remove();
    message.remove();
  };
  
  // Автозакрытие через 3 секунды
  setTimeout(() => {
    overlay.remove();
    message.remove();
  }, 3000);
}

// Убираем ошибку при вводе
document.addEventListener('DOMContentLoaded', function() {
  const inputs = document.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      this.classList.remove('error');
    });
  });
});

function scrollToFeedback() {
  const section = document.getElementById('feedback-form');
  if (section) {
    const top = section.offsetTop - 40; // 40px отступ сверху
    window.scrollTo({
      top: top,
      behavior: 'smooth'
    });
  }
}

function submitForm() {
  const phoneInput = document.getElementById('phone-input');
  const nameInput = document.getElementById('name-input');
  const messageInput = document.getElementById('message-input');
  
  let errors = [];
  
  // Проверка телефона
  const phoneDigits = phoneInput.value.replace(/\D/g, '');
  if (phoneDigits.length < 11) errors.push('Номер телефона');
  
  // Проверка имени (минимум 2 символа)
  const nameValue = nameInput.value.trim();
  if (!nameValue) {
    errors.push('Имя');
  } else if (nameValue.length < 2) {
    alert('⚠️ Имя должно содержать не менее 2 символов!');
    return;
  }
  
  // Проверка сообщения
  if (!messageInput.value.trim()) errors.push('Описание проблемы');
  
  if (errors.length > 0) {
    alert('⚠️ Не заполнены: ' + errors.join(', '));
    return;
  }
  
  alert('✅ Спасибо! Мы свяжемся с вами в ближайшее время.');
  phoneInput.value = '';
  nameInput.value = '';
  messageInput.value = '';
}

// Карусель с авто-сменой
document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.carousel-slide');
  console.log('Найдено слайдов:', slides.length);
  
  if (slides.length === 0) {
    console.error('Слайды не найдены! Проверьте HTML.');
    return;
  }
  
  let currentIndex = 0;
  const totalSlides = slides.length;
  const delay = 3000;

  function goToSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    currentIndex = index;
  }

  function nextSlide() {
    const nextIndex = (currentIndex + 1) % totalSlides;
    goToSlide(nextIndex);
  }

  let autoPlay = setInterval(nextSlide, delay);
  console.log('✅ Карусель запущена. Слайдов:', totalSlides);
});