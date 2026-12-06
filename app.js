const STORE_CONFIG = {
  storeName: 'RyocPay',
  waNumber: '6289688195223',
  displayPhone: '+62 896-8819-5223',
  productName: 'Google AI Pro 18 Bulan',
  priceText: 'Rp 70.000',
};

let selectedPayment = 'QRIS';

function buildWhatsAppMessage() {
  const nameInput = document.getElementById('input-name');
  const noteInput = document.getElementById('input-note');
  const buyerName = nameInput ? nameInput.value.trim() : '';
  const buyerNote = noteInput ? noteInput.value.trim() : '';

  const lines = [
    `Halo Admin ${STORE_CONFIG.storeName}! 👋`,
    `Saya mau order paket berikut:`,
    '',
    `• Paket: ${STORE_CONFIG.productName} (${STORE_CONFIG.priceText})`,
  ];

  if (buyerName) {
    lines.push(`• Nama: ${buyerName}`);
  }
  lines.push(`• Metode Bayar: ${selectedPayment}`);
  if (buyerNote) {
    lines.push(`• Catatan: ${buyerNote}`);
  }
  lines.push('', 'Mohon info proses & langkah selanjutnya ya kak. Terima kasih!');

  return lines.join('\n');
}

function buildWaUrl(text) {
  return `https://wa.me/${STORE_CONFIG.waNumber}?text=${encodeURIComponent(text)}`;
}

function syncOrderLinks() {
  const msg = buildWhatsAppMessage();
  const url = buildWaUrl(msg);

  const previewEl = document.getElementById('wa-message-preview');
  if (previewEl) {
    previewEl.textContent = msg;
  }

  const orderBtn = document.getElementById('btn-order-wa');
  if (orderBtn) {
    orderBtn.setAttribute('href', url);
  }
}

function initDirectHeaderLink() {
  const headerBtn = document.getElementById('header-wa-btn');
  if (headerBtn) {
    const quickText = `Halo Admin ${STORE_CONFIG.storeName}! Saya tertarik dengan Jasa Pay ${STORE_CONFIG.productName}, boleh info detailnya?`;
    headerBtn.setAttribute('href', buildWaUrl(quickText));
  }
}

function initPaymentPills() {
  const pills = document.querySelectorAll('#payment-pills .pay-pill');
  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      pills.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPayment = btn.getAttribute('data-method') || 'QRIS';
      syncOrderLinks();
    });
  });
}

function initInputs() {
  ['input-name', 'input-note'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', syncOrderLinks);
    }
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll('#faq-list .faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((it) => {
        it.classList.remove('open');
        const tr = it.querySelector('.faq-trigger');
        if (tr) tr.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function syncPriceTags() {
  document.querySelectorAll('[data-store-price]').forEach((el) => {
    el.textContent = STORE_CONFIG.priceText;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  syncPriceTags();
  initDirectHeaderLink();
  initPaymentPills();
  initInputs();
  initFaqAccordion();
  syncOrderLinks();
});
