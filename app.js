const message = document.getElementById('message');
const playBtn = document.getElementById('playBtn');
const installBtn = document.getElementById('installBtn');
let deferredPrompt = null;

playBtn.addEventListener('click', () => {
  message.textContent = 'Игровой клиент и сервер ещё не подключены. Это демонстрационная версия лаунчера.';
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) {
    message.textContent = 'Если кнопка установки недоступна, открой меню Chrome и выбери «Установить приложение», когда этот пункт появится.';
    return;
  }
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
  message.textContent = 'BocMan установлен на устройство!';
  installBtn.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      message.textContent = 'Сайт открыт, но офлайн-режим пока не активирован.';
    });
  });
}
