 function checkTypes() {
    var name = "Mit";
    var score = 89;
    var isReady = true;

    document.getElementById("typeResult").innerHTML =
      "Name: " + typeof name + "<br>" +
      "Score: " + typeof score + "<br>" +
      "Is Ready: " + typeof isReady;
  }

  function convertTypes() {
    var marksText = "89";
    var marksNumber = Number(marksText);
    var age = 14;
    var ageText = String(age);

    document.getElementById("convertResult").innerHTML =
      '"89" as a number: ' + marksNumber + "<br>" +
      "Type: " + typeof marksNumber + "<br><br>" +
      "14 as text: " + ageText + "<br>" +
      "Type: " + typeof ageText;
  }

  function replaceText() {
    var sentence = "I like maths because maths is fun.";
    var newSentence = sentence.replace(/maths/g, "coding");

    document.getElementById("replaceResult").innerHTML =
      "Original: " + sentence + "<br><br>" +
      "Fixed: " + newSentence;
  }

  function catchError() {
    try {
      var result = totalMarks + 10;
      document.getElementById("errorResult").innerHTML = "Result: " + result;
    }
    catch(error) {
      document.getElementById("errorResult").innerHTML =
        "Oops! An error was caught: " + error.message;
    }

     } 
     
     
     
function fixError() {
    try {
    var totalMarks = 89;
      var result = totalMarks + 10;
      document.getElementById("fixedResult").innerHTML = "Result: " + result;
    }
    catch(error) {
      document.getElementById("fixedResult").innerHTML =
        "Oops! An error was caught: " + error.message;
    }
    // i dont get this
     }