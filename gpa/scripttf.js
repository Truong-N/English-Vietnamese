// convert string to array. Splitting  using empty line
      const arr = str.split(/\n\s*\n/)
      // Split each element in array by '\n'
      for (let i = 0; i < arr.length; i++) {
         // remove question number e.g. replace '1. '' with ''
         arr[i] = arr[i].replace(/^\d+\.\s*/gm, '')
         // remove 'A.' or 'B.' before True or False in data
         arr[i] = arr[i].replace(/^[A-B]\.\s*/gm, '')
         // in each 1d element of array has 3 lines 
         // 1st line is the question
         // 2nd line is True
         // 3rd line is False
         // split 1d element into 2d array
         arr[i] = arr[i].split(/[\r\n]/)
      }
      console.log(arr)
      const question = document.getElementById("question")
      const option1 = document.getElementById("option1")
      const option2 = document.getElementById("option2")
      const radioButtons = document.querySelectorAll('input[name="plan"]');
      const outputText = document.getElementById('output');
      const answerP = document.getElementById('answer');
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

            answer = arr[ind][3]
            option1.innerHTML = arr[ind][1]
            option2.innerHTML = arr[ind][2]
         } else {
            window.location.href = nextFile
         }
      }
      show()
      radioButtons.forEach(radio => {
         radio.addEventListener('change', (event) => {
            // setTimeout(() => {
            //    // 3. Update the text with the value of the clicked button
            //    const sel = document.querySelector(`label[for="${event.target.id}"]`).textContent;
            //    if (answer === sel) {
            //       outputText.innerHTML = "<h3>Correct</h3>"
            //       setTimeout(() => {
            //          outputText.innerHTML = ' '
            //          radio.checked = false;
            //          arr.splice(ind, 1)
            //          show()
            //       }, 2000)
            //    } else {
            //       outputText.innerHTML = "<h3> Incorrect</h3>"
            //    }
            // }, 0);

            outputText.innerHTML = `<h3>${answer}</h3>`

            setTimeout(() => {
            alert('press enter key to continue')
                     outputText.innerHTML = ' '
                     radio.checked = false;
                     arr.splice(ind, 1)
                     show()
                  }, 2000)
         });
      });

      // }