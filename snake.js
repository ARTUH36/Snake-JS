const game = document.getElementById("game");
let dir = null
let rows = 20
let cols = 45
let matrix = Array.from({length: rows}, () => new Array(cols).fill(false))
let act = null
let current = null
let newhead = 0
let apply = 0

const counter = document.getElementById("counter");
counter.textContent = 4

cells = []
console.log(matrix)
let y = 30
for (let i = 0; i < rows; i++) {
    let x = 30
    cells[i] = []
    for (let j = 0; j < cols; j++) {
        console.log(x + " " + y)
        const square = document.createElement("div")
        square.classList.add("square")
        square.style.left = x + "px"
        square.style.top = y + "px"
        game.appendChild(square)
        x += 30
        cells[i][j] = square
        

    }
    y += 30
}

let snake = [
    {x: 2, y: 2},
    {x: 3, y: 2},
    {x: 4, y: 2},
    {x: 5, y: 2}

]

function update() {

    for (let i = 0; i < rows; i++) {
         for (let j = 0; j < cols; j++) {
            cells[i][j].classList.remove("snake")
         }
        }

    for (const {x, y} of snake) {
        matrix[y][x] = true
        cells[y][x].classList.add("snake")

    // if ((head.x + 1 >= cols || head.x < 0 || head.y >= rows || head.y < 0) && (typeof head !== 'undefined')) {location.reload}

    }

}
requestAnimationFrame(() => update());
rand()
function move_right() {
  try {
        let head = snake[snake.length - 1]
        let newhead = { x: head.x + 1, y: head.y }
      if (cells[head.y][head.x + 1].classList.contains("snake")) {
        location.reload()
      } else {
        snake.push(newhead)
        update()
      }

        update()
      if (!cells[newhead.y][newhead.x].classList.contains("coin")) {

        snake.shift()


      }else {cells[newhead.y][newhead.x].classList.remove("coin"); rand()}

      } catch (error) {location.reload()}
    } 
function move_up() {
  try {
        let head = snake[snake.length - 1]
        let newhead = { x: head.x, y: head.y - 1 }
      if (cells[head.y - 1][head.x].classList.contains("snake")) {
        location.reload()
      } else {
        snake.push(newhead)
        update()
      }
        update()
      if (!cells[newhead.y][newhead.x].classList.contains("coin")) {

        snake.shift()


      }else {cells[newhead.y][newhead.x].classList.remove("coin"); rand()}

      if (head.x + 1 >= cols || head.x < 0 || head.y >= rows || head.y < 0)
      {location.reload()}} catch (error) {location.reload()}} 
function move_left() {
  try {
        let head = snake[snake.length - 1]
        let newhead = { x: head.x - 1, y: head.y }
      if (cells[head.y][head.x - 1].classList.contains("snake")) {
        location.reload()
      } else {
        snake.push(newhead)
        update()
      }

        update()
      if (!cells[newhead.y][newhead.x].classList.contains("coin")) {

        snake.shift()


      }else {cells[newhead.y][newhead.x].classList.remove("coin"); rand()}

      if (head.x + 1 >= cols || head.x < 0 || head.y >= rows || head.y < 0)
      {location.reload()}} catch (error) {location.reload()}}
function move_down() {
  try {

        let head = snake[snake.length - 1]
        let newhead = { x: head.x, y: head.y + 1}
      if (cells[head.y + 1][head.x].classList.contains("snake")) {
        location.reload()
      } else {
        snake.push(newhead)
        update()
      }
      if (!cells[newhead.y][newhead.x].classList.contains("coin")) {

        snake.shift()
      

      } else {cells[newhead.y][newhead.x].classList.remove("coin"); rand()}

      if (head.x + 1 >= cols || head.x < 0 || head.y >= rows || head.y < 0)
      {location.reload()}} catch (error) {location.reload()}}
window.addEventListener("keydown", (event) => {
    if (event.key === "d" && dir !== "left") {
      if (act) {
        clearInterval(act)
      }
      dir = "right"
        act = setInterval(() => {
        move_right() 
        }, 100);
    }

})
window.addEventListener("keydown", (event) => {
    if (event.key === "s" && dir !== "up") {
      if (act) {
        clearInterval(act)
      }
      dir = "down"
        act = setInterval(() => {
        move_down()
        }, 100);

    }
})
window.addEventListener("keydown", (event) => {
    if (event.key === "w" && dir !== "down") {
      if (act) {
        clearInterval(act)
      }
      dir = "up"
        act = setInterval(() => {
        move_up() 
        }, 100);

    }
})
window.addEventListener("keydown", (event) => {
    if (event.key === "a" && dir !== "right") {       
      if (act) {
        clearInterval(act)
      }
      dir = "left"
        act = setInterval(() => {
        move_left()
        }, 100);

    }
})


function rand() {

  for (let i = 0; i <= apply; i++) {
    counter.textContent++
    current = cells[Math.round(Math.random() * (rows - 1))][Math.round(Math.random() * (cols - 1))]
    current.classList.add("coin");
  }
  if (Math.random() < 0.10) {
    apply++
  }

}

