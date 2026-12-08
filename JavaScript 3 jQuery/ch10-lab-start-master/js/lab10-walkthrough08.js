/* put your animation code here */
$(function() {
    /* --- Bước 2: Di chuyển sang trái 495px (đã comment out ở Bước 3) --- */
    /*
    $("button").click(function() {
        $("#box").animate({left: '495px'});
    });
    */

    /* --- Bước 3: Thay đổi đồng thời 3 thuộc tính CSS (đã comment out ở Bước 4) --- */
    /*
    $("button").click(function() {
        $("#box").animate({
            left: '495px',
            opacity: '1',
            height: '50px'
        });
    });
    */

    /* --- Bước 4: Nối chuỗi 3 hiệu ứng chạy tuần tự nối tiếp nhau --- */
    $("button").click(function() {
        $("#box")
            .animate({
                left: '495px',
                opacity: '1',
                height: '50px'
            })
            .animate({top: '400px', opacity: '0.2'})
            .animate({height: '200px'}, 2000);
    });
});
