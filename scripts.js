const add = document.getElementById("add-btn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const infoInput = document.getElementById("info");
const tableBody = document.getElementById("table-body");
const errorMsg = document.getElementById("error-msg");

const sliderLineElement = document.getElementById('slider__line');
const nextBtnElement = document.getElementById('next-btn');
const prevBtnElement = document.getElementById('prev-btn');

const dataJson = localStorage.getItem('myTableData');
const data = JSON.parse(dataJson);

if (data.length) {
  data.forEach(({name, email, phone, info}) => addRowToTable(name, email, phone, info))
}

function saveDataToLocalStorage() {
  const rows = tableBody.querySelectorAll("tr");
  const data = [];

  rows.forEach((row) => {
    const cells = row.querySelectorAll("td");
    if (cells.length >= 4) {
      data.push({
        name: cells[0].textContent,
        email: cells[1].textContent,
        phone: cells[2].textContent,
        info: cells[3].textContent
      });
    }
  });
  // Сохраняем массив объектов в виде JSON-строки
  localStorage.setItem("myTableData", JSON.stringify(data));
}

function addRowToTable(name, email, phone, info) {
  const tr = document.createElement("tr");

  // Создаем ячейки с данными
  tr.innerHTML = `
                <td>${name}</td>
                <td>${email}</td>
                <td>${phone}</td>
                <td>${info}</td>
                <td><button class="delete-btn">Удалить</button></td>
            `;

  // Добавляем обработчик для кнопки удаления
  const deleteBtn = tr.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    tr.remove(); // Удаляем строку из DOM
    saveDataToLocalStorage(); // Обновляем localStorage
  });

  tableBody.appendChild(tr);
}

add.onclick = function (event) {
  // event.preventDefault(); // Отменяем перезагрузку страницы

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const info = infoInput.value.trim();

  // Сбрасываем предыдущие ошибки
  nameInput.classList.remove("error");
  emailInput.classList.remove("error");
  phoneInput.classList.remove("error");
  infoInput.classList.remove("error");
  errorMsg.style.display = "none";

  let isValid = true;

  // Проверка на пустоту
  if (!name || !email || !phone || !info) {
    isValid = false;
    if (!name) nameInput.classList.add("error");
    if (!email) emailInput.classList.add("error");
    if (!phone) phoneInput.classList.add("error");
    if (!info) infoInput.classList.add("error");
  }

  // Проверка Email с помощью регулярного выражения
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    isValid = false;
    emailInput.classList.add("error");
  }

  // Если есть ошибки, показываем сообщение и прерываем
  if (!isValid) {
    errorMsg.style.display = "block";
    return;
  }

  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  infoInput.value = "";

  // Если все ок, добавляем строку, сохраняем и очищаем поля
  addRowToTable(name, email, phone, info);
  saveDataToLocalStorage();

};

//

const SLIDE_WIDTH = 500;
let currentSlide = 1;

const nextSlide = () => {
    if (currentSlide == 4) {
        currentSlide = 1;
        sliderLineElement.style.left = `-${SLIDE_WIDTH * (currentSlide - 1)}px`;
        return;
    };
    sliderLineElement.style.left = `-${SLIDE_WIDTH * currentSlide}px`;
    currentSlide++;
}

const prevSlide = () => {
    if (currentSlide == 1) {
        currentSlide = 4;
        sliderLineElement.style.left = `-${SLIDE_WIDTH * (currentSlide - 1)}px`;
        return;
    }
    currentSlide--;
    sliderLineElement.style.left = `-${SLIDE_WIDTH * (currentSlide - 1)}px`;
}
nextBtnElement.onclick = nextSlide;
prevBtnElement.onclick = prevSlide;

setInterval(nextSlide, 5000);
