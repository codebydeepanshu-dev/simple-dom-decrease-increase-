var inc = document.querySelector("#q")
var dec = document.querySelector("#q2")
var h1 = document.querySelector('h1');

let a = 0;

inc.addEventListener('click', function () {
  a++;
  h1.innerHTML ="result : "+ a;
});

dec.addEventListener('click', function () {
  a--;
  h1.innerHTML = "result :" + a;
});
