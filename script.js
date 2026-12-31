"use strict";
const services={
 "Диагностика":{text:"Проверка компьютера и поиск причины неисправности.",items:["Проверка запуска и стабильности","Проверка температуры и состояния компонентов","Поиск причин ошибок и сбоев"]},
 "Ремонт ПК":{text:"Восстановление работоспособности компьютера после определения причины поломки.",items:["Аппаратные и программные неисправности","Замена неисправных комплектующих","Проверка работы после ремонта"]},
 "Чистка и уход":{text:"Профилактическое обслуживание системы охлаждения.",items:["Очистка от пыли","Замена термопасты при необходимости","Проверка температуры после обслуживания"]},
 "Сборка и апгрейд":{text:"Подбор совместимых комплектующих под ваши задачи и бюджет.",items:["Подбор конфигурации","Сборка или обновление ПК","Проверка совместимости и стабильности"]}
};
const nav=document.getElementById("nav"),menu=document.querySelector(".menu-button");
const closeMenu=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Открыть меню")};
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Закрыть меню":"Открыть меню")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.querySelectorAll("a").forEach(n=>n.classList.toggle("active",n===a));closeMenu()}));
window.addEventListener("resize",()=>{if(innerWidth>900)closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
const dialog=document.getElementById("service-dialog"),select=document.getElementById("service-select");
let chosen="";
function request(service){if(service)select.value=service;if(dialog.open)dialog.close();document.getElementById("contact").scrollIntoView({block:"start"});select.focus({preventScroll:true});}
document.querySelectorAll("[data-service]").forEach(card=>card.addEventListener("click",()=>{chosen=card.dataset.service;const detail=services[chosen];document.getElementById("dialog-title").textContent=chosen;document.getElementById("dialog-text").textContent=detail.text;document.getElementById("dialog-list").replaceChildren(...detail.items.map(s=>{const li=document.createElement("li");li.textContent=s;return li}));dialog.showModal()}));
dialog.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
document.getElementById("dialog-request").addEventListener("click",()=>request(chosen));
document.querySelectorAll("[data-request]").forEach(b=>b.addEventListener("click",()=>request(b.dataset.request)));
const form=document.getElementById("request-form"),result=document.getElementById("request-result"),out=document.getElementById("request-text"),status=document.getElementById("copy-status");
form.addEventListener("submit",e=>{e.preventDefault();const detail=form.elements.description.value.trim();if(!detail){form.elements.description.setCustomValidity("Опишите проблему");form.elements.description.reportValidity();return}form.elements.description.setCustomValidity("");out.value="Заявка в ATRIUM PC Service\nУслуга: "+select.value+"\nОписание проблемы: "+detail;result.hidden=false;status.textContent="";out.focus();out.select()});form.elements.description.addEventListener("input",()=>form.elements.description.setCustomValidity(""));
document.getElementById("copy-request").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(out.value);status.textContent="Текст скопирован"}catch{out.focus();out.select();status.textContent="Выделен текст заявки — скопируйте его вручную."}});
