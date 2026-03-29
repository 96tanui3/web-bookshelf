
let books = JSON.parse(localStorage.getItem("books")) || [];
let editIndex = null;

const shelf = document.getElementById("bookshelf");
const modal = document.getElementById("modal");

function saveData(){
  localStorage.setItem("books", JSON.stringify(books));
}

function render(){
  shelf.innerHTML = "";

  books.forEach((book,index)=>{

    const div = document.createElement("div");
    div.className = "book";

    div.innerHTML = `
      <a href="${book.link}" target="_blank">
        <img src="${book.image || 'https://via.placeholder.com/120x180'}">
      </a>
      <div class="book-title">${book.title}</div>
      <div class="book-buttons">
        <button onclick="editBook(${index})">編集</button>
        <button onclick="deleteBook(${index})">削除</button>
      </div>
    `;

    shelf.appendChild(div);
  });
}

render();


document.getElementById("addBook").onclick = ()=>{
  editIndex = null;
  modal.style.display = "block";
};


document.getElementById("cancel").onclick = ()=>{
  modal.style.display = "none";
};


document.getElementById("save").onclick = ()=>{

  const title = document.getElementById("title").value;
  const link = document.getElementById("link").value;
  const imageFile = document.getElementById("image").files[0];

  if(!title || !link) return;

  if(imageFile){
    const reader = new FileReader();

    reader.onload = function(e){
      saveBook(title,link,e.target.result);
    };

    reader.readAsDataURL(imageFile);

  }else{
    saveBook(title,link,null);
  }
};

function saveBook(title,link,image){

  const data = {title,link,image};

  if(editIndex !== null){
    books[editIndex] = data;
  }else{
    books.push(data);
  }

  saveData();
  render();
  modal.style.display = "none";
}


function deleteBook(index){
  books.splice(index,1);
  saveData();
  render();
}


function editBook(index){

  const book = books[index];

  document.getElementById("title").value = book.title;
  document.getElementById("link").value = book.link;

  editIndex = index;
  modal.style.display = "block";
}