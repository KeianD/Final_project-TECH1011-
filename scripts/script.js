
function Javaexample1(){
 document.getElementById("javaexample1").innerHTML = "Look, I've changed!";
}

const paragraphCollection = document.getElementsByClassName("paragraph");
      function Javaexample2(){
      for (let i = 0; i < paragraphCollection.length; i++) {
        paragraphCollection[i].style.backgroundColor = "#a0a0a0";//loops through all elements with the same class
      }

      document.getElementsByClassName("heading")[0].innerHTML = "hello world";//only changes one
    }

function changeevent() {
  var x = document.getElementById("mySelect").value;
  document.getElementById("demo").innerHTML = "You selected: " + x;
}
