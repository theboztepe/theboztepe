$(document).ready(function () {
});
function PrintFunction(div) {

    Popup($(div).html());
}
function Popup(data) {
    var printwindow = window.open('yazdirmadivi');
    printwindow.document.write('<h2></h2>');
    printwindow.document.write('<table></table>');
    printwindow.document.write(data);
    printwindow.document.close();
    printwindow.focus();
    printwindow.print();
    printwindow.close();
}