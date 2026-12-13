// convert string to array. Splitting  using empty line
const arr = str.split(/\n\s*\n/)
// Split each element in array by '\n'
for (let i = 0; i < arr.length; i++) {
   // remove question number e.g. replace '1. '' with ''
   arr[i] = arr[i].replace(/^\d+\.\s*/gm, '')
   
   arr[i] = arr[i].split(/[\r\n]/)
}
console.log(arr)
const question = document.getElementById("question")
const option1 = document.getElementById("option1")
const option2 = document.getElementById("option2")
const radioButtons = document.querySelectorAll('input[name="plan"]');
const outputText = document.getElementById('output');
const answerP = document.getElementById('answer');
const arrLen = document.getElementById('arr-len')

arrLen.innerHTML = `Remain: ${arr.length}`
let answer = ''
let ind = 0 // index
function show() {
   // array is empty go to next file
   if (arr.length > 0) {
      // choose question by random
      ind = Math.floor(Math.random() * arr.length)
      // ind = 0 is the question, ind = 1 is answer True, ind = 2 is answer False
      question.innerHTML = arr[ind][0]
      // the correct answer endsWith("~")
      // loop through 1 and 2 to find the answer, if string end with ~ it is the correct answer
      // save correct answer to variable answer
      // remove '~'

      // for (let a = 1; a < 3; a++) {
      //    if (arr[ind][a].endsWith("~")) {
      //       arr[ind][a] = arr[ind][a].replace(/~$/, "");
      //       answer = arr[ind][a]
      //    }
      // }

      answer = arr[ind][1]
      
   } else {
      window.location.href = nextFile
   }
}
show()
let selectedRadio = null;
radioButtons.forEach(radio => {
   radio.addEventListener('change', (event) => {
      const sel = document.querySelector(`label[for="${event.target.id}"]`).textContent;
      const arrSel = sel.split(" ")
      const answerArr = answer.split(" ")
      
      radio.parentElement.style.backgroundColor = arrSel[1].toLowerCase() === answerArr[1].toLowerCase() ? 'lightgreen' : 'red'
      outputText.innerHTML = `<h3>${answer}</h3>`
      selectedRadio = radio;
   });
});
const nextQuestion = document.querySelector(".next-question");
nextQuestion.addEventListener("click", (event) => {
      outputText.innerHTML = ' '
      selectedRadio.checked = false
      selectedRadio.parentElement.style.backgroundColor = 'white'
      arr.splice(ind, 1)
      arrLen.innerHTML = `Remain: ${arr.length}`

      show()
   }
)