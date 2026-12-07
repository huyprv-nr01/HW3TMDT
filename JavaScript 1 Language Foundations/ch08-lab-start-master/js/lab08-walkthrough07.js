/* add code here */
var	daysOfWeek	=	new	Array("Mon","Tues","Wed","Thur",	"Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");
document.write(daysOfWeek+"<br>");
document.write("<table	border=1>");
document.write("<tr>");
for	(var	i	=	0;	i	<	daysOfWeek.length;	i++){
    if	(daysOfWeek[i].length	<	4)
day	=	daysOfWeek[i];
else
day	=	"<em>"	+	daysOfWeek[i]	+	"</em>";
document.write("<th>"	+	day	+	"</th>");
}
document.write("</tr>");
document.write("<tr>");
for (var d = 1; d <= 30; d++) {
    document.write("<td>" + d + "</td>");
 // Cứ đủ 7 ngày (7, 14, 21, 28) thì đóng hàng cũ và mở hàng mới
    if (d % 7 == 0) {
        document.write("</tr><tr>");
        //Chỗ này có đóng thẻ </tr> và mở thẻ <tr> mới vì mỗi hàng là 1 tuần, mỗi tuần có 7 ngày. Khi d chia hết cho 7 thì nghĩa là đã đủ 7 ngày, cần đóng hàng cũ và mở hàng mới.
    }
}
document.write("</tr>");
document.write("</table>");