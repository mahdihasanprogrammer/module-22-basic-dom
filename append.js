// system-1;

//  1. parent node ;
const body = document.body;

// 2. create child node;
const newElement = document.createElement('section');


// 3. append places section to the body;
body.appendChild(newElement);
newElement.innerHTML='<h1>hello bangladesh welcome to the show</h1> <p>our container to the append</p>';





// system 2;
const section2 = document.createElement('section');
body.appendChild(section2);


const h1 = document.createElement('h1');
h1.innerText='append child er 2nd system';
section2.appendChild(h1);

const ul = document.createElement('ul');
section2.appendChild(ul);

const li1 =document.createElement('li');
li1.innerText='Pakistan';

const li2 =document.createElement('li');
li2.innerText='Bangladesh';

const li3 =document.createElement('li');
li3.innerText='NewZealand';

ul.appendChild(li1)
ul.appendChild(li2)
ul.appendChild(li3)

