$(function () {
    $("#tblSiparis").on("click", ".btnSiparisSil", function () {
        var btn = $(this);
        bootbox.confirm("Siparişi silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Siparis/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
 });
$(function () {
    $("#tblMasa").on("click", ".btnMasaSil", function () {
        var btn = $(this);
        bootbox.confirm("Masayı silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Masa/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});
$(function () {
    $("#tblGarson").on("click", ".btnGarsonSil", function () {
        var btn = $(this);
        bootbox.confirm("Garsonu silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Garson/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
    });
$(function () {
    $("#tblUrun").on("click", ".btnUrunSil", function () {
        var btn = $(this);
        bootbox.confirm("Ürünü silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Urun/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            } 
        })


    })
});
$(function () {
    $("#tblKullanici").on("click", ".btnKullaniciSil", function () {
        var btn = $(this);
        bootbox.confirm("Kullaniciyi silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Kullanici/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});
$(function () {
    $("#tblMasalar").on("click", ".btnMasalarSil", function () {
        var btn = $(this);
        bootbox.confirm("Masayı silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Masalar/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});
$(function () {
    $("#tblRez").on("click", ".btnRezSil", function () {
        var btn = $(this);
        bootbox.confirm("Rezervasyonu silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Rezervasyon/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});
$(function () {
    $("#tblFirma").on("click", ".btnFirmaSil", function () {
        var btn = $(this);
        bootbox.confirm("Firmayı silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Rapor/FirmaSil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});
$(function () {
    $("#tblFatura").on("click", ".btnFaturaSil", function () {
        var btn = $(this);
        bootbox.confirm("Faturayı silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Rapor/FaturaSil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});


$(function () {
    $("#tblStok").on("click", ".btnStokSil", function () {
        var btn = $(this);
        bootbox.confirm("Stoğu silmek istediğinize emin misiniz?", function (result) {
            if (result) {
                var id = btn.data("id");

                $.ajax({
                    type: "GET",
                    url: "/Stok/Sil/" + id,
                    success: function () {
                        btn.parent().parent().parent().parent().remove();
                    }
                });
            }
        })


    })
});

$(document).ready(function () {
    $("#tblCikar").on("click", ".Cikar",function () {
        //Herhangi bir satırdaki <a..> </a> tagı tıklandığı zaman tetiklenecek olan metotdur.
        if (confirm(" silmek istediğinizden emin misiniz?")) {
            var ID = $(this).attr('name');
            //Tıklanan ilgili linkin name özelliğindeki ID değerini çekiyoruz.
            $.ajax({
                url: '/Masa/ListedeSil/' + ID,//Ajax ile tetiklenecek ilgili adresi belirliyoruz.
                type: 'POST',
                dataType: 'json',
                success: function (data) {
                    $("#Durum").html(data);
                    //Gelen Json veriyi ilgili taga yerleştiriyoruz.
                }
            });

            $(this).parent('td').parent('tr').remove();
            //Ajax işlemi başarıyla sonuçlandıktan sonra ilgili satırı bu komut ile siliyoruz.
        }
    });
});

//$(document).ready(function () {
//    $('#DataTable').DataTable();
//    $('#checkBoxAll').click(function () {
//        if ($(this).is(":checked")) {
//            $(".chkCheckBoxId").prop("checked", true)
//        }
//        else {
//            $(".chkCheckBoxId").prop("checked", false)
//        }
//    });
//});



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