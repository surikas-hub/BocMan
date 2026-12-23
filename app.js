const content=document.getElementById('tabContent');
const modal=document.getElementById('modal');
const modalTitle=document.getElementById('modalTitle');
const modalDesc=document.getElementById('modalDescription');
document.querySelectorAll('[data-modal]').forEach(btn=>btn.addEventListener('click',()=>{
  const register=btn.dataset.modal==='register';
  modalTitle.textContent=register?'Регистрация':'Вход';
  modalDesc.textContent='Демо-форма. Серверная авторизация пока не подключена.';
  modal.showModal();
}));
document.getElementById('demoSubmit').addEventListener('click',e=>{
  e.preventDefault(); modal.close();
  alert('Это демонстрация интерфейса. Регистрация появится после подключения сервера.');
});
document.getElementById('playBtn').addEventListener('click',()=>{
  alert('Игровой клиент и адрес тестового сервера пока не подключены. Кнопка заработает после этапа интеграции.');
});
const pages={
 home:['Главная','Это первая тестовая версия лаунчера BocMan RolePlay.'],
 settings:['Настройки','<div class="setting-row"><span>Версия лаунчера</span><b>0.1.0</b></div><div class="setting-row"><span>Игровой клиент</span><b>Не подключён</b></div><div class="setting-row"><span>Автообновление</span><b>Позже</b></div>'],
 news:['Новости','Пока новостей нет. Здесь появятся объявления о тестах, обновлениях и запуске сервера.'],
 about:['О проекте','BocMan RolePlay — независимый игровой RP-проект в разработке. Это ранняя демонстрационная версия лаунчера.']
};
document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===btn));
  const [title,body]=pages[btn.dataset.tab];content.innerHTML=`<h2>${title}</h2><p>${body}</p>`;
}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
