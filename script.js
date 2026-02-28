const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyAe0C8LPUIcDWKEFYuaR7UKKUxo0W3roS-lPFiN0YL0sUYPcyyr_Kt1_AkUAIEl0au/exec';

const header = document.querySelector('header');
const contactForm = document.getElementById('contact-form');

function updateHeaderShadow() {
  if (!header) {
    return;
  }

  header.classList.toggle('scrolled', window.scrollY > 10);
}

window.addEventListener('scroll', updateHeaderShadow);
updateHeaderShadow();

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '전송 중...';
    }

    const formData = {
      name: document.getElementById('name')?.value.trim() || '',
      email: document.getElementById('email')?.value.trim() || '',
      company: document.getElementById('company')?.value.trim() || '',
      message: document.getElementById('message')?.value.trim() || ''
    };

    try {
      if (APPS_SCRIPT_URL) {
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }

      alert('상담 신청이 접수되었습니다. 빠르게 연락드리겠습니다.');
      contactForm.reset();
    } catch (error) {
      alert('전송 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || '제출하기';
      }
    }
  });
}