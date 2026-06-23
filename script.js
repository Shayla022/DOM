// DOM Method / DOM Api 
// document.getElementById()
// document.getElementByClassName()
// document.getElementBytagName()
// document.quarySelector()
// document.quarySelectorAll()

let headerTitle = document.getElementById("header-title")
// console.log(headerTitle)
headerTitle.innerHTML = "Hello"
// headerTitle.innerText = "Hellooooo"
// headerTitle.textContent = "Hell"
// headerTitle.style.color = "red"

// console.log(headerTitle.innerHTMl)
// console.log(headerTitle.innerText)
// console.log(headerTitle.textContent)

headerTitle = document.getElementsByTagName("h1");
// console.log(headerTitle[0])
// headerTitle[0].innerText = "helllll"
// headerTitle[0].innerHTML = "hell"
// headerTitle[0].textContent = "hello"

let title = document.getElementsByClassName("title")
// console.log(title)
// title[0].innerHTML = "qwerty"
// title[1].innerHTML = "qwerty"

// title[0].style.backgroundColor = "red"
// title[0].style.padding = "10px"

let listItems = document.quarySelector(".list-group-item");
// listItems = document.quarySelectorAll(".list-group-item");
// console.log(listItems);

// listItems = document.getElementsByClassName("list-group-item")
// console.log(listItems);

// console.log(Array.isArray(listItems))
// listItems = Array.from(listItems)
// console.log(listItems)

// listItems.forEach((list, idx) => {
//     console.log(list)
//     if (idx % 2 === 0) {
//         list.style.backgroundColor = "red"
//         list.style.color = "#fff"
//     } else {
//         list.style.backgroundColor = "blue"
//         list.style.color = "#fff"
//     }
// })
    

// listItems = document.querySelectorAll(".list-group-item");
// console.log(listItems)

// listItems.forEach((list, idx) => {
//     console.log(list)
//     if (idx % 2 === 0) {
//         list.style.backgroundColor = "red"
//         list.style.color = "#fff"
//     } else {
//         list.style.backgroundColor = "blue"
//         list.style.color = "#fff"
//     }
// })

// let ilItems = document.getElementsById("items");

// console.log(ulItems.childNodes)
// console.log(ulItems.firstChild)
// console.log(ulItems.firstElementChild)
// console.log(ulItems.firstElementChild.nextElementSibling)
// console.log(ulItems.lastElementChild.previousElementSibling)
// console.log(ulItems.lastElementChild)
// console.log(ulItems.firstElementChild.firstElementChild.classList)
// console.log(ulItems.firstElementChild.firstElementChild.className)


// Event listeners
// ulItems[0].addEventListeners("mousemove", function (e) {
//    console.log("clicked!!");
// console.log(e);

// console.log(e.clientX, e.clientY);

// document.body.style.backgroundColor = `rgb(${e.clientX/6}, ${e.clientY/3}, ${e.clientX-e.clientY})`
// });










