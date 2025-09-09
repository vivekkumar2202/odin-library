let myLibrary = [];
let addBook = document.querySelector("#new");

class Book {
    constructor(title, author, pages, read) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }

    changeReadStatus() {
        if (this.read === "yes"){
            this.read = "no";
        }
        else {
            this.read = "yes";
        }
    }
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
        row.setAttribute("data-bid", book["id"]);

        for (const item in book) {
            if (item !== "id" && typeof book[item] !== "function") {
                let cell = document.createElement("td");
                cell.textContent = book[item];
                if (item === "read") {
                    let status = document.createElement("button");
                    status.textContent = "Change Status";
                    cell.appendChild(status);
                    status.addEventListener("click", () => {
                        book.changeReadStatus();
                        display();
                    })
                }
                row.appendChild(cell);
            }
        }

        let cell = document.createElement("td");
        let button = document.createElement("button");

        row.appendChild(cell);
        cell.appendChild(button);
        button.textContent = "Delete";

        button.addEventListener("click", e => {
            let btn = e.target;
            let row = btn.parentElement.parentElement;
            bookId = row.dataset.bid;
            myLibrary = myLibrary.filter(item => item["id"] !== bookId);
            row.remove();
        })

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