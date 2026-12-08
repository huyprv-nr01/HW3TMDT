/* put your DOM code here */
$(function () {
    // create a new DOM element
    var img = $('<img src="images/art/thumbs/13030.jpg" >');

    // and now add the new element relative to the panel
    var panel = $('.panel');

    /* --- Các bước chèn phần tử trước đó (đã comment out theo tiến trình bài tập) --- */
    // Bước 2: Chèn ảnh ngay sau .panel
    // panel.after(img);

    // Bước 3: Chèn ảnh ngay trước .panel
    // panel.before(img);

    // Bước 4: Chèn ảnh vào cuối bên trong .panel
    // panel.append(img);

    // Bước 5: Chèn ảnh vào đầu bên trong .panel
    // panel.prepend(img);

    // Bước 6: Cách viết đảo ngược của Bước 4
    // img.appendTo(panel);

    // Bước 7: Cách viết đảo ngược của Bước 5
    // img.prependTo(panel);

    // Bước 8: Cách viết đảo ngược của Bước 3 (chèn ảnh ngay trước .panel)
    img.insertBefore(panel);
});
