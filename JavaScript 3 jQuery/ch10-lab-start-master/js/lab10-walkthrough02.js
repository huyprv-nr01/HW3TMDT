/* try the different selection calls here */
// Bước 2: Chọn thẻ textarea và gán giá trị
var msg = $('#msgArea');
msg.val("here is some new text");

// Bước 3: Thay đổi nội dung HTML của phần tử #first
$('#first').html("new Title");

// Bước 4: Lấy giá trị thuộc tính class của #msgArea và hiển thị
$('#msgArea').val("My class is " + $('#msgArea').attr("class"));

// Bước 5: Chọn tất cả thẻ <button> và đổi màu nền sang đỏ
var buttons = $('button');
buttons.css('background-color', 'red');

// Bước 6: Đổi màu nền của thẻ <body> sang màu ngà (ivory)
var temp = $('body');
temp.css("background-color", "ivory");

// Bước 7: Thêm class 'selected' cho các phần tử có class .center-icons
$('.center-icons').addClass('selected');
