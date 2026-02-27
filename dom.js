let div = document.createElement("div");
let h1 = document.createElement("h1");
let p = document.createElement("p");
let ul = document.createElement("ul");
let button = document.createElement("button");

let clicks = 0; 
div.id = "myDiv";

button.innerText = "Add new list item";

document.body.appendChild(div);
div.appendChild(h1);
div.appendChild(p);
div.appendChild(ul);
document.body.appendChild(button);

h1.innerHTML = "Welcome to DOM homework";
p.innerHTML = "This is your first DOM homework assignment";

ul.append("Raise ");
ul.append("Him ");
ul.append("Again ");

highlight = h1.className = "highlight";

h1.style.backgroundColor = "green"


function genRandCol() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let colors = "rgb(" + r + "," + g + "," + b + ")";

    return colors;
}

button.addEventListener("click", function() {
    clicks += 1;
    li = document.createElement('li');
    li.innerHTML = "New List Item " + clicks;
    li.style.color = genRandCol();
    ul.append(li);
})

div.addEventListener("click", function(){div.style.backgroundColor = genRandCol()});