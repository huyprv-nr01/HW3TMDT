/* code goes here */

/* --- Bước 2: Hàm simpleHandler bản gốc (đã comment out ở Bước 5) --- */
/*
function simpleHandler(event) {
    alert("button was clicked");
}
*/

/* --- Bước 5: Hàm simpleHandler ẩn/hiện nội dung tức thì (đã comment out ở Bước 6) --- */
/*
function simpleHandler(event) {
    var content = document.getElementById("content");
    if (btn.innerHTML == "Hide") {
        content.style.display = "none";
        btn.innerHTML = "Show";
    } else {
        content.style.display = "block";
        btn.innerHTML = "Hide";
    }
}
*/

/* --- Bước 6: Hàm simpleHandler kết hợp hiệu ứng CSS3 và độ trễ setTimeout --- */
function simpleHandler(event) {
    var content = document.getElementById("content");
    if (btn.innerHTML == "Hide") {
        btn.innerHTML = "Show";
        content.className = "makeItDisappear";
        // change the display mode after a 1000 millisecond delay
        setTimeout(function() {
            content.style.display = "none";
        }, 1000);
    } else {
        btn.innerHTML = "Hide";
        content.style.display = "block";
        // change the class after a 500 millisecond delay
        setTimeout(function() {
            content.className = "makeItNormal";
        }, 500);
    }
}

var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

// Bước 3: Đổi class khi di chuột vào ảnh
var img = document.getElementById("mainImage");
/* changes the style of the image when it is moused over */
img.addEventListener("mouseover", function (event) {
    img.className = "makeItGray";
});

// Bước 4: Khôi phục class khi rời chuột khỏi ảnh
/* remove the styling when mouse leaves image */
img.addEventListener("mouseout", function (event) {
    img.className = "makeItNormal";
});
