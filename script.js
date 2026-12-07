$(function () {

  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) {
      $(this).addClass("active");
    }
  });

});
