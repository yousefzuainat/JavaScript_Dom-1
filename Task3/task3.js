const container = document.getElementById("container");

const ul = container.children[0];

ul.style.backgroundColor="blue"

const target = ul.children[3]; // 4th item

target.style.cssText=`
color:red
`

