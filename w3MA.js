$(document).ready(function () {

  function checkWindowSize() {
      let width = $(window).width();
      if (width > 700) {
          $(".nav-links").show();      // show full menu
          $(".menu-icon").hide();      // hide hamburger
      } else {
          $(".nav-links").hide();      // hide menu initially
          $(".menu-icon").show();      // show hamburger
      }
  }

  // Run on page load
  checkWindowSize();

  // Run on window resize
  $(window).resize(function () {
      checkWindowSize();
  });

  // Hamburger toggle
  $(".menu-icon").click(function () {
      $(".nav-links").slideToggle();
  });

});
