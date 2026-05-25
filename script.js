const firstNameInp = document.querySelector("#firstNameInput");
const lastNameInp = document.querySelector("#lastNameInput");
const phoneInp = document.querySelector("#phoneInput");
const emailInp = document.querySelector("#emailInput");

const btnEl = document.querySelector("#addBookmarkBtn");
const listEl = document.querySelector("#bookmarkList");

const STORAGE_KEY = "contactValue";
let editIndex = null;

const bookArrey = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
createBookItems(bookArrey);

btnEl.addEventListener("click", () => {
    const firstName = firstNameInp.value.trim();
    const lastName = lastNameInp.value.trim();
    const phone = phoneInp.value.trim();
    const email = emailInp.value.trim();

    if (!firstName || !lastName || !phone || !email) {
        alert("Будь ласка, заповніть всі поля!");
        return;
    }

    const newContact = { firstName, lastName, phone, email };

    if (editIndex !== null) {
        bookArrey[editIndex] = newContact;
        editIndex = null;
        btnEl.textContent = "Додати контакт";
    } else {
        bookArrey.push(newContact);
    }

    savedData();
    clearInputs();
    createBookItems(bookArrey);
});

function createBookItems(arr) {
    const item = arr.map((elem, index) => {
        return `<li id="${index}">
            <div class="contact-info">
                <strong>${elem.firstName} ${elem.lastName}</strong><br>
                <span>телефон ${elem.phone}</span> | <span>✉️ ${elem.email}</span>
            </div>
            <div class="contact-actions">
                <button type="button" class="edit-btn">Редагувати</button>
                <button type="button" class="delete-btn">Видалити</button>
            </div>
        </li>`;
    }).join("");
    listEl.innerHTML = item;
}

listEl.addEventListener("click", (event) => {
    if (event.target.nodeName !== "BUTTON") {
        return;
    }

    const li = event.target.closest("li");
    const id = Number(li.id);

    if (event.target.classList.contains("delete-btn")) {
        bookArrey.splice(id, 1);
        
        if (editIndex === id) {
            editIndex = null;
            btnEl.textContent = "Додати контакт";
            clearInputs();
        }
        
        savedData();
        createBookItems(bookArrey);
    }

    if (event.target.classList.contains("edit-btn")) {
        const contact = bookArrey[id];
        
        firstNameInp.value = contact.firstName;
        lastNameInp.value = contact.lastName;
        phoneInp.value = contact.phone;
        emailInp.value = contact.email;

        editIndex = id;
        btnEl.textContent = "Зберегти зміни";
    }
});

function savedData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookArrey));
}

function clearInputs() {
    firstNameInp.value = "";
    lastNameInp.value = "";
    phoneInp.value = "";
    emailInp.value = "";
}