$(document).ready(function(){
  var bodyOverflowStyle;

  function showModalHandler(modalSelector) {
    $(modalSelector).fadeIn();
    return false;
  }
  
  function hideModalHandler(modalSelector) {
    $(modalSelector).fadeOut();
    document.body.style.overflow = bodyOverflowStyle;
  }
  
  // 클릭 이벤트 연결
  $(".checkBtn .privacy1").click(function() {
    showModalHandler(".modal.privacy1");
  });
  
  $(".checkBtn .privacy2").click(function() {
    showModalHandler(".modal.privacy2");
  });
  
  $(".btn-close").click(function() {
    hideModalHandler(".modal");
  });
  
  // modal-content 클릭 이벤트 처리
  $(".modal-content").click(function(event) {
    event.stopPropagation(); // modal 내용 클릭했을 때 꺼짐 방지
  });
  
  // modal 클릭 이벤트 연결
  $(".modal").click(function() {
    hideModalHandler(".modal");
  });

  /* Gsap -- */
  gsap.registerPlugin(ScrollTrigger);

  const t1 = gsap.timeline();

  t1.from(".section1 img",{
    opacity: 0, scale:.8, x:300, y:300, ease: 'power4', duration: 1
  })

  const t2 = gsap.timeline();

  t2.from("form > ul, form > div",{
    y: 100, opacity:0, stagger: 0.5
  })

  ScrollTrigger.create({
    trigger: "form",
    start: "top center",
    end: "bottom center",
    animation: t2,
    // markers: true,
  });
});