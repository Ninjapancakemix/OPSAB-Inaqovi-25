// veeva next and previous slides
function JSnextSlide(){
  com.veeva.clm.nextSlide();
}
function JSprevSlide(){
  com.veeva.clm.prevSlide();
}

//home button
function gotoHome() {
	com.veeva.clm.gotoSlide("01-home-01-SE-apr25.zip","");
}

// main menu links
function gotoBurden() {
  com.veeva.clm.gotoSlide("02-burden-01-SE-apr25.zip","");
}

function gotoPatient() {
  com.veeva.clm.gotoSlide("04-patient-cat-SE-apr25.zip","");
}

function gotoPpIntro() {
  com.veeva.clm.gotoSlide("05-pp-intro-SE-apr25.zip","");
}

function gotoIntroInaqoui() {
  com.veeva.clm.gotoSlide("14-intro-inaqoui-01-SE-apr25.zip","");
}

function gotoAscertain() {
  com.veeva.clm.gotoSlide("17-ascertain-SE-apr25.zip","");
}

function gotoBio() {
  com.veeva.clm.gotoSlide("18-bio-SE-apr25.zip","");
}

function gotoIv() {
  com.veeva.clm.gotoSlide("19-iv-SE-apr25.zip","");
}

function gotoComparison() {
  com.veeva.clm.gotoSlide("19-comparison-SE-apr25.zip","");
}

function gotoSafety() {
  com.veeva.clm.gotoSlide("19-safety-SE-apr25.zip","");
}

function gotoPosology() {
  com.veeva.clm.gotoSlide("20-posology-01-SE-apr25.zip","");
}

function gotoReasons() {
  com.veeva.clm.gotoSlide("22-reasons-01-SE-apr25.zip","");
}

//main menu slide out
function menuSlide() {
    let menu = document.getElementById("mainMenu");
    menu.classList.toggle("showMenu");
}

//popups
function showPopUp01() {
  document.getElementById('popUp01')
  .classList.add('showPopUp');
}

function showPopUp02() {
  document.getElementById('popUp02')
  .classList.add('showPopUp');
}

function showPopUp03() {
  document.getElementById('popUp03')
  .classList.add('showPopUp');
}

function closePopUp01() {
  document.getElementById('popUp01')
  .classList.remove('showPopUp');
}

function closePopUp02() {
  document.getElementById('popUp02')
  .classList.remove('showPopUp');
}

function closePopUp03() {
  document.getElementById('popUp03')
  .classList.remove('showPopUp');
}

//patient profile links
function gotoPpDavid() {
  com.veeva.clm.gotoSlide("06-pp-david-01-SE-apr25.zip","");
}

function gotoPpSonia() {
  com.veeva.clm.gotoSlide("07-pp-sonia-01-SE-apr25.zip","");
}

function gotoPpHassan() {
  com.veeva.clm.gotoSlide("08-pp-hassan-01-SE-apr25.zip","");
}

function gotoPpOleg() {
  com.veeva.clm.gotoSlide("10-pp-oleg-01-en-Nov23","");
}
