const myLibrary = [];
let addBook = document.querySelector("#new");  

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    let book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function display() {
    let tbody = document.querySelector("tbody");
    let table_body = document.querySelector("tbody");

    if (tbody) {
        tbody.innerHTML = "";
    }
     
    for (const book of myLibrary) {
        let row = document.createElement("tr");
        for (const item in book) {
            let cell = document.createElement("td");
            cell.textContent = book[item];
            row.appendChild(cell);
        }

        table_body.appendChild(row);
    } 
}

addBook.addEventListener("click", addNewBook);

function addNewBook () {
    let form = document.querySelector("form");
    let submit = document.querySelector('button[type="submit"]');
    form.classList.remove("hidden");
    submit.addEventListener("click", submitFun);
}

function submitFun(e) {
    let form = document.querySelector("form");
    let selected = document.querySelector('input[name="read"]:checked');
    if (selected) {
        addBookToLibrary(form.title.value, form.author.value, form.pages.value, selected.value);
    }
    form.reset();
    form.classList.add("hidden");
    display();
    e.preventDefault();
}