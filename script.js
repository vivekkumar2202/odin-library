const myLibrary = [];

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
    let table_body = document.querySelector("tbody");
    
    for (const book of myLibrary) {
        let row = document.createElement("tr");

        for (const item in book) {
            let cell = document.createElement("td");
            cell.textContent = book[item];
            row.appendChild(cell);
            console.log(typeof item);
        }

        table_body.appendChild(row);
    } 
}

addBookToLibrary('dskfnks', 'sjfks', 88, "yes");

display()

console.log(myLibrary[0].id)