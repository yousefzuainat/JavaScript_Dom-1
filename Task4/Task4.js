const oldElement = document.createElement("p");

oldElement.textContent = "Old Text";
document.body.appendChild(oldElement);

const newElement = document.createElement("p");

newElement.textContent = "New Updated Text";

newElement.classList.add("new-class");
oldElement.replaceWith(newElement);