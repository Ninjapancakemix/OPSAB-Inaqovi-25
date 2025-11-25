// veeva next and previous slides
function JSnextSlide(){
  com.veeva.clm.nextSlide();
}
function JSprevSlide(){
  com.veeva.clm.prevSlide();
}

//home button
function gotoHome() {
	com.veeva.clm.gotoSlide("01-home-01-NO-apr25.zip","");
}

// main menu links
function gotoBurden() {
  com.veeva.clm.gotoSlide("02-burden-01-NO-apr25.zip","");
}

function gotoPatient() {
  com.veeva.clm.gotoSlide("04-patient-cat-NO-apr25.zip","");
}

function gotoPpIntro() {
  com.veeva.clm.gotoSlide("05-pp-intro-NO-apr25.zip","");
}

function gotoIntroInaqoui() {
  com.veeva.clm.gotoSlide("14-intro-inaqoui-01-NO-apr25.zip","");
}

function gotoAscertain() {
  com.veeva.clm.gotoSlide("17-ascertain-NO-apr25.zip","");
}

function gotoBio() {
  com.veeva.clm.gotoSlide("18-bio-NO-apr25.zip","");
}

function gotoIv() {
  com.veeva.clm.gotoSlide("19-iv-NO-apr25.zip","");
}

function gotoComparison() {
  com.veeva.clm.gotoSlide("19-comparison-NO-apr25.zip","");
}

function gotoSafety() {
  com.veeva.clm.gotoSlide("19-safety-NO-apr25.zip","");
}

function gotoPosology() {
  com.veeva.clm.gotoSlide("20-posology-01-NO-apr25.zip","");
}

function gotoReasons() {
  com.veeva.clm.gotoSlide("22-reasons-01-NO-apr25.zip","");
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

// selection buttons
window.onload = function () {

  document.querySelectorAll('.option-button').forEach(button => {
    button.addEventListener('click', function() {
        this.classList.toggle('clicked');
    });
  });
}

// Global declaration of buttonStates
var buttonStates = {
    button1: 0,
    button2: 0,
    button3: 0,
    button4: 0
    // Add more buttons as needed
};

// Function to toggle the state of a button
function toggleButtonState(buttonId) {
    buttonStates[buttonId] = buttonStates[buttonId] === 0 ? 1 : 0;
}

// Set up event listeners for each button on window load
window.onload = function() {
    document.querySelectorAll('.option-button').forEach(function(button, index) {
        button.addEventListener('click', function() {
            var buttonId = 'button' + (index + 1);
            toggleButtonState(buttonId);
            this.classList.toggle('clicked');
        });
    });
};

function Clickstream() {
    var myObject = {};
    myObject.DAV_OPT1_AT_INA_23__c = buttonStates.button1;
    myObject.DAV_OPT2_AT_INA_23__c = buttonStates.button2;
    myObject.DAV_OPT3_AT_INA_23__c = buttonStates.button3;
    myObject.DAV_OPT4_AT_INA_23__c = buttonStates.button4;
    com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults);   
}

// Comment out after testing complete
function printSavedResults(result) {

  }

