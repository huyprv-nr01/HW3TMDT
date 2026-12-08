
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* your code goes here */
/* --- Exercise 9.5 - Bước 2: Chạy trực tiếp khi DOM chưa tải xong (đã comment out ở Bước 4) --- */
/*
var divToGet = document.getElementById("div1");
alert(divToGet.innerHTML);
*/

/* --- Exercise 9.5 - Bước 4: Đưa vào sự kiện window load (đã comment out ở Exercise 9.6 - Bước 7) --- */
/*
window.addEventListener("load", function() {
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);
});
*/

/* --- Exercise 9.6 - Bước 7: Gắn sự kiện mouseover cho tất cả .movingDiv --- */
window.addEventListener("load", function() {
    var divs = document.querySelectorAll(".movingDiv");
    for (var i = 0; i < divs.length; i++) {
        divs[i].addEventListener("mouseover", function (e) {
            alert("triggered by " + e.target.id);
        });
    }
});