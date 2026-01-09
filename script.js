function goToRecommendation() {
    // select all checked elements
    let selectedcheckBoxes = document.querySelectorAll("input[type='checkbox']:checked")
    //console.log(selectedcheckBoxes)

     //validate Symptom
     if(selectedcheckBoxes.length == 0){
        alert("Select Atleast ONE Symptom")
        return
     }


     //Retrive checked or selected symptoms
     let selectedSymptoms= []
     selectedcheckBoxes.forEach( function(checkbox) {
        selectedSymptoms.push(checkbox.value)
        })
       // console.log(selectedSymptoms)

      // store the data in browser storage as JSON
      localStorage.setItem("symptoms", JSON.stringify(selectedSymptoms))

      // Programatically navigate
      location.href = "recommendation.html"
}

// Show recommendation on recommendation.html (runs when DOM is ready)
function showRecommendation() {
   const resultEl = document.getElementById("result")
   if (!resultEl) return

   // Retrieve data from Browser Storage
   const symptomsStr = localStorage.getItem("symptoms")
   if (!symptomsStr) {
      resultEl.innerHTML = '<b>No symptoms provided.</b>'
      return
   }

   let symptoms
   try {
      symptoms = JSON.parse(symptomsStr)
   } catch (e) {
      symptoms = symptomsStr.split(',')
   }

   let severity = ""
   let doctor = ""

   if (symptoms.includes("chestpain") || symptoms.includes("breathing")) {
      severity = "SEVERE"
      doctor = "EMERGENCY DOCTOR"
   } else if (symptoms.includes("highfever") || symptoms.includes("vomiting")) {
      severity = "MODERATE"
      doctor = "SPECIALIST DOCTOR"
   } else {
      severity = "MILD"
      doctor = "GENERAL PHYSICIAN"
   }

   resultEl.innerHTML = `
      <b>Symptom:</b> ${symptoms.join(', ')} <br>
      <b>Severity:</b> ${severity} <br>
      <b>Recommended doctor:</b> ${doctor}
   `

   localStorage.setItem("doctor", doctor)
}
function confirmAppointment() {
   localStorage.setItem("pname",pname.value)
   localStorage.setItem("age",age.value)
   localStorage.setItem("appointmentdate",appointmentdate.value)

   location.href = "confirmation.html"
   return false

}
// Language selection data
const languagedata = {
     en: {
      title : "My Virtual Hospital",
      desc:"online health Assistance (Educations_)",
      start:"start health Check",
      footer:"&#9888; Polepalli : Anil Kumar &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 25kp5A6110",
      welcome:"Welcome",
      p :" This Virtual hospital helps you assess symptoms severity and book appointments."
   },
   te: {
      title :"నా వర్చువల్ హాస్పిటల్",
      desc:"ఓన్లైన్ హెల్త్ అసిస్టన్స్ (ఈడుకేషన్స్)",
      start:"హెల్త్ చెక్ పని ప్రారంభించడం",
      footer:"&#9888; పోలేపల్లి : అనిల్ కుమార్ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 25kp5A6110",
      welcome:"స్వాగతం",
      p :"ఈ వర్చువల్ హాస్పిటల్ మీకు లక్షణాల తీవ్రతను అంచనా వేయడంలో మరియు అపాయింట్‌మెంట్‌లను బుక్ చేయడంలో సహాయపడుతుంది."
   }
}

function setLanguage(lang) {
   document.getElementById("title").innerHTML = languagedata[lang].title
   document.getElementById("desc").innerHTML = languagedata[lang].desc
   document.getElementById("start").innerHTML = languagedata[lang].start
   document.getElementById("footer").innerHTML = languagedata[lang].footer
   document.getElementById("welcome").innerHTML = languagedata[lang].welcome
   document.getElementById("p").innerHTML = languagedata[lang].p
}

      
   
   
