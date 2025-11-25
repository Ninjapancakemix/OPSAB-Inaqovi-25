// veeva next and previous slides
function JSnextSlide(){
  com.veeva.clm.nextSlide();
}
function JSprevSlide(){
  com.veeva.clm.prevSlide();
}

//home button
function gotoHome() {
	com.veeva.clm.gotoSlide("01-home-01-NL-apr25.zip","");
}

// main menu links
function gotoBurden() {
  com.veeva.clm.gotoSlide("02-burden-01-NL-apr25.zip","");
}

function gotoPatient() {
  com.veeva.clm.gotoSlide("04-patient-cat-NL-apr25.zip","");
}

function gotoPpIntro() {
  com.veeva.clm.gotoSlide("05-pp-intro-NL-apr25.zip","");
}

function gotoIntroInaqoui() {
  com.veeva.clm.gotoSlide("14-intro-inaqoui-01-NL-apr25.zip","");
}

function gotoAscertain() {
  com.veeva.clm.gotoSlide("17-ascertain-NL-apr25.zip","");
}

function gotoBio() {
  com.veeva.clm.gotoSlide("18-bio-NL-apr25.zip","");
}

function gotoIv() {
  com.veeva.clm.gotoSlide("19-iv-NL-apr25.zip","");
}

function gotoComparison() {
  com.veeva.clm.gotoSlide("19-comparison-NL-apr25.zip","");
}

function gotoSafety() {
  com.veeva.clm.gotoSlide("19-safety-NL-apr25.zip","");
}

function gotoPosology() {
  com.veeva.clm.gotoSlide("20-posology-01-NL-apr25.zip","");
}

function gotoReasons() {
  com.veeva.clm.gotoSlide("22-reasons-01-NL-apr25.zip","");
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

function closePopUp01() {
  document.getElementById('popUp01')
  .classList.remove('showPopUp');
}

//patient profile links
function gotoPpDavid() {
  var myObject = {};
  myObject.CONS1_AT_INA_23__c = 1;
  com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults); 
  com.veeva.clm.gotoSlide("06-pp-david-01-nord-jan25.zip","");
 
}

function gotoPpSonia() {
  var myObject = {};
  myObject.CONS2_AT_INA_23__c = 1;
  com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults); 
  com.veeva.clm.gotoSlide("07-pp-sonia-01-nord-jan25.zip","");

}

function gotoPpHassan() {
  var myObject = {};
  myObject.CONS3_AT_INA_23__c = 1;
  com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults); 
  com.veeva.clm.gotoSlide("08-pp-hassan-01-nord-jan25.zip","");

}

function gotoPpOleg() {
  var myObject = {};
  myObject.CONS4_AT_INA_23__c = 1;
  com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults); 
  com.veeva.clm.gotoSlide("09-pp-oleg-01-nord-jan25.zip","");
 
}

//Comment out after testing complete
 function printSavedResults(result) {
  //  alert('Selected');
   }
