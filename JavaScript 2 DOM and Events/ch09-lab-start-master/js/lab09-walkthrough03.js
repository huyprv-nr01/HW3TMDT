/* code goes here */
// Bước 1: Tạo phần tử <p>, thêm nội dung và chèn vào div#first
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);
first.appendChild(p);

// Bước 3: Xóa phần tử <li> có id="deleteThisOne" khỏi danh sách #iconList
var icons = document.getElementById("iconList");
icons.removeChild(document.getElementById("deleteThisOne"));