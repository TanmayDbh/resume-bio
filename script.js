$(function () {

  // 1. Highlight the current page in the menu
  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) {
      $(this).addClass("active");
    }
  });

});