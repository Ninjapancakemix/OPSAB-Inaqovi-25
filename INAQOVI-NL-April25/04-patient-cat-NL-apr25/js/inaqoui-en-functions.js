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

// patient pathway selection
window.onload = function () {
  let selections = [];
  let alertMessage = '';

const pathwayFunctionMap = {
    'David': 'pathway1David',
    'Sonia': 'pathway2Sonia',
    'Hassan': 'pathway3Hassan',
    'Oleg': 'pathway4Oleg'
};

document.querySelectorAll('.option-button').forEach(button => {
    button.addEventListener('click', function() {
        this.classList.toggle('clicked');
        let option = this.id.replace('option', '');
        let index = selections.indexOf(option);
        if (index > -1) {
            selections.splice(index, 1);
        } else {
            selections.push(option);
        }
    });
});


  function addweight() {
var weightedselections = {};
var maxweight = 6;
 selections.forEach(option => {
      weightedselections[option] = maxweight;
       maxweight = maxweight - 1;
      });

  
console.log(weightedselections);
 return weightedselections;
}

 document.getElementById('submit').addEventListener('click', function() {
    let weightedselections = addweight();
    let winner = determinePathway(selections);
    
    if (winner) {
        myClickstream(weightedselections);
        let pathwayFunctionName = pathwayFunctionMap[winner];
        if (pathwayFunctionName && typeof window[pathwayFunctionName] === 'function') {
            window[pathwayFunctionName](); // Execute the function
        } else {
            console.log('No valid function found for pathway:', pathwayFunctionName);
        }
        
    } else {
        console.log('No Pathway Determined');
        alert('No Pathway Determined');
    }
});

function determinePathway(selections) {
    var points = { 'Sonia': 0, 'Hassan': 0, 'Oleg': 0, 'David': 0 };

    for (let selection of selections) {
        updatePoints(selection, selections, points);

        if (checkForWinner(points)) {
            return determineWinner(points);
        }
    }

    return determineWinner(points); // Return the winner after processing all selections
}

function updatePoints(selection, selections, points) {
    switch (selection) {
        case '1':
            points['Sonia'] += 1;
            break;
        case '2':
        case '3':
            points['Hassan'] += 1;
            break;
        case '4':
            let randomOutcome = Math.random();
            if (selections.length === 2 && (selections.includes('2') || selections.includes('3'))) {
                // Special case: '4' with '2' or '3'
                if (randomOutcome < 0.33) {
                    points['David'] += 1;
                } else if (randomOutcome < 0.66) {
                    points['Sonia'] += 1;
                } else {
                    points['Hassan'] += 1;
                }
            } else if (selections.length === 1) {
                // '4' is selected alone
                if (randomOutcome < 0.5) {
                    points['David'] += 1;
                } else {
                    points['Sonia'] += 1;
                }
            } else {
                // '4' in other scenarios
                points['David'] += 1;
                points['Sonia'] += 1;
            }
            break;
        case '5':
            points['Oleg'] += 2; // '5' gives double points to Oleg
            break;
        case '6':
            points['David'] += 1;
            break;
    }
}

function checkForWinner(points) {
    const highestPoint = Math.max(...Object.values(points));
    return Object.values(points).some(point => point >= 2 && point === highestPoint);
}

function determineWinner(points) {
    const highestPoint = Math.max(...Object.values(points));
    return Object.keys(points).find(key => points[key] === highestPoint);
}

 } 


   function myClickstream(weightedselections){
   var myObject = {};

    myObject.CS_AT_INA_23__c = weightedselections['3'] || 0;
    myObject.TTTRT_AT_INA_23__c = weightedselections['1'] || 0;
    myObject.TM_AT_INA_23__c = weightedselections['2'] || 0;
    myObject.TT_AT_INA_23__c = weightedselections['4'] || 0;
    myObject.ECOGPS_AT_INA_23__c = weightedselections['6'] || 0;
    myObject.IM_AT_INA_23__c = weightedselections['5'] || 0;

    myObject.No_CS_AT_INA_23__c = weightedselections['3'] ? 1 : 0;
    myObject.No_TTTRT_AT_INA_23__c = weightedselections['1'] ? 1 : 0;
    myObject.No_TM_AT_INA_23__c = weightedselections['2'] ? 1 : 0;
    myObject.No_TT_AT_INA_23__c = weightedselections['4'] ? 1 : 0;
    myObject.No_ECOGPS_AT_INA_23__c = weightedselections['6'] ? 1 : 0;
    myObject.No_IM_AT_INA_23__c = weightedselections['5'] ? 1 : 0;

   com.veeva.clm.createRecord("Call_Clickstream_vod__c", myObject, printSavedResults);
    }

//Comment out after testing complete
 function printSavedResults(result) {
  //  alert('Selected');
   }



function pathway1David() {
  com.veeva.clm.gotoSlide("06-pp-david-01-nord-jan25.zip","");
}

function pathway2Sonia() {
  com.veeva.clm.gotoSlide("07-pp-sonia-01-nord-jan25.zip","");
}

function pathway3Hassan() {
  com.veeva.clm.gotoSlide("08-pp-hassan-01-nord-jan25.zip","");
}

function pathway4Oleg() {
  com.veeva.clm.gotoSlide("09-pp-oleg-01-nord-jan25.zip","");
}