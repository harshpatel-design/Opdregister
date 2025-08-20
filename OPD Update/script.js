const form = document.querySelector(".form");
const containerFluid = document.querySelector(".container-fluid");
const uhId = document.querySelector(".uhid");
const opdnumber = document.querySelector(".opdnumber");
const patientName = document.querySelector("#PatientName");
const patientAge = document.querySelector("#PatientAge");
const patientgender = document.querySelector("#gender");
const date = document.querySelector("#dateInput");
const time = document.querySelector("#timeInput");
const doctorename = document.querySelector("#doctorename");
const VisitType = document.querySelector("#visit");
const contectNumber = document.querySelector("#conectNumber");
const city = document.querySelector("#c");
const state = document.querySelector("#s");
const country = document.querySelector("#con");
const cases = document.getElementById("case");
const table = document.getElementById("mytable");
const container2 = document.querySelector(".container2");
const newCase = document.querySelector(".newCase");
const addObj = document.querySelector("#addObj");
const showOpd = document.querySelector(".show");
const searchbox = document.querySelector(".searchbox");
const searchInp = document.querySelector("#searchInp");
const query = searchInp.value;


let patientList = [];

window.onload = function () {
  const storedData = localStorage.getItem("myData");
  if (storedData) {
    patientList = JSON.parse(storedData);
    update();
  }
};

const stateCity = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Pasighat", "Ziro"],
  "Assam": ["Guwahati", "Tezpur", "Dibrugarh", "Silchar"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Darbhanga"],
  "Chhattisgarh": ["Raipur", "Bilaspur", "Korba", "Durg"],
  "Goa": ["Panaji", "Margao", "Vasco-da-Gama", "Mapusa"],
  "Gujarat": ["Ahmedabad", "Surat", "Rajkot", "Vadodara"],
  "Haryana": ["Faridabad", "Gurugram", "Sonipat", "Ambala"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Bokaro", "Hazaribagh"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangalore", "Hubli-Dharwad"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
  "Manipur": ["Imphal", "Bishnupur", "Ukhrul", "Tamenglong"],
  "Meghalaya": ["Shillong", "Tura", "Cherrapunji", "Jowai"],
  "Mizoram": ["Aizawl", "Lunglei", "Serchhip", "Champhai"],
  "Nagaland": ["Kohima", "Mokokchung", "Tuensang", "Zunheboto"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
  "Punjab": ["Amritsar", "Ludhiana", "Jalandhar", "Patiala"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Ajmer"],
  "Sikkim": ["Gangtok", "Namchi", "Mangan", "Gyalshing"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
  "Tripura": ["Agartala", "Udaipur", "Kumarghat", "Amarpur"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Varanasi"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Rishikesh"],
  "West Bengal": ["Kolkata", "Darjeeling", "Asansol", "Howrah"],
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Chandigarh": ["Chandigarh"],
  "Delhi": ["New Delhi", "Delhi"],
  "Jammu & Kashmir": ["Srinagar", "Jammu"],
  "Ladakh": ["Leh", "Kargil"],
  "Lakshadweep": ["Kavaratti"],
  "Puducherry": ["Puducherry"]
};


for (let s in stateCity) {
  let option = document.createElement("option");
  option.innerText = s;
  option.value = s;
  state.appendChild(option);
}


state.addEventListener("change", function () {
  city.innerHTML = '<option value="">Select City</option>';
  let cities = stateCity[this.value] || [];
  cities.forEach(c => {
    let option = document.createElement("option");
    option.value = c;
    option.innerText = c;
    city.appendChild(option);
  });
});

function EditRow(OHIID) {
  const patientData = patientList.find((e) => e?.OHIID == OHIID);

  let error = document.querySelectorAll(".error");
  error.forEach((e) => {
    e.classList.add("hide");
  });

  date.value = patientData.date;
  time.value = patientData.time;
  patientName.value = patientData.patientName;
  patientAge.value = patientData.patientAge;
  state.value = patientData.state;
  state.dispatchEvent(new Event("change"));
  city.value = patientData.city;
  country.value = patientData.country;
  contectNumber.value = patientData.contectNumber;
  cases.value = patientData.case;
  patientgender.value = patientData.patientgender;
  doctorename.value = patientData.doctoreName;
  uhId.value = patientData.OHIID;
  opdnumber.value = patientData.OPDNUMBER;


  containerFluid.classList.remove("hide");
  table.classList.add("hide");
  newCase.classList.add("hide");
}


function update() {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";
  patientList.forEach((e, index) => {
    tbody.innerHTML += `
                <tr class = "tr">
                    <td>${e.date}</td>
                    <td>${e.time}</td>
                    <td>${e.case}</td>
                    <td class= "Width">${e.doctoreName}</td>
                    <td>${e.patientName}</td>
                    <td>${e.patientAge}</td>
                    <td>${e.patientgender}</td>
                    <td>${e.OPDNUMBER}</td>
                    <td>${e.OHIID}</td>
                    <td>${e.city}</td>
                    <td>${e.state}</td>
                    <td>${e.country}</td>
                    <td>${e.contectNumber}</td>                 
                   <td><button onclick="EditRow('${e.OHIID}')" class="Edit">Edit</button></td>               
                    <td><button onclick="deleteRow('${e.OHIID}')" class="Delete">Delete</button></td>                 
                </tr>
    `;
  });

}

function addpaitent() {

  if (uhId.value === '' || opdnumber.value === "") {

    let obj = {
      id: patientList?.length + 1,
      date: date.value,
      time: time.value,
      patientName: patientName.value.trim().toUpperCase(),
      patientAge: patientAge.value,
      OPDNUMBER: patientList?.length + 1,
      OHIID: Date.now(),
      city: city.value,
      state: state.value,
      country: country.value,
      contectNumber: +contectNumber.value,
      case: cases.value.toUpperCase(),
      patientgender: patientgender.value,
      doctoreName: doctorename.value.trim().toUpperCase(),
    }

    patientList.push(obj);
    localStorage.setItem("myData", JSON.stringify(patientList));

    date.value = "";
    time.value = "";
    patientName.value = "";
    patientAge.value = "";
    city.value = "";
    state.value = "";
    country.value = "";
    contectNumber.value = "";
    doctorename.value = "";
    cases.value = ''
    patientgender.value = ''
    alert("OPD Create");
    console.log(city.value);

  }

  else {
    const p = patientList.find(harsh);

    function harsh(e) {
      return e.OHIID == uhId.value
    }

    p.date = date.value;
    p.time = time.value;
    p.patientName = patientName.value.trim().toUpperCase();
    p.patientAge = patientAge.value;
    p.OPDNUMBER = opdnumber.value;
    p.OHIID = Number(uhId.value);
    p.city = city.value;
    p.state = state.value;
    p.country = country.value;
    p.contectNumber = contectNumber.value.trim();
    p.case = cases.value.toUpperCase();
    p.patientgender = patientgender.value;
    p.doctoreName = doctorename.value.trim().toUpperCase();

    alert("OPD Update");

    date.value = "";
    time.value = "";
    patientName.value = "";
    patientAge.value = "";
    city.value = "";
    state.value = "";
    country.value = "";
    contectNumber.value = "";
    cases.value = "";
    patientgender.value = "";
    doctorename.value = "";

  }
  containerFluid.classList.add("hide");
  newCase.classList.remove("hide");
  table.classList.remove("hide");
  update();

}

function saveData() {
  localStorage.setItem("myData", JSON.stringify(patientList));
}



newCase.addEventListener("click", (e) => {
  containerFluid.classList.remove("hide");
  table.classList.add("hide");
  newCase.classList.add("hide");
  addObj.innerText = "Submit";
  showOpd.classList.remove("hide");
  searchbox.classList.add("hide");

  document.querySelectorAll(".error").forEach(err => err.classList.add("hide"));

  date.value = "";
  time.value = "";
  patientName.value = "";
  patientAge.value = "";
  city.value = "";
  state.value = "";
  country.value = "";
  contectNumber.value = "";
  doctorename.value = "";
  uhId.value = '';
  opdnumber.value = '';
  cases.value = '';
  patientgender.value = '';
  patientgender.style.backgroundColor = "#dc143c5d";
  cases.style.backgroundColor = "#dc143c5d";
});


showOpd.addEventListener("click", () => {
  containerFluid.classList.add("hide");
  newCase.classList.remove("hide");
  table.classList.remove("hide");
  showOpd.classList.add("hide");
  searchbox.classList.remove("hide");
  query.innerHTML = ''
  update();
})

function deleteRow(OHIID) {
  if (confirm("Are you sure you want to delete this record?")) {
    patientList = patientList.filter(p => p.OHIID != OHIID);
    saveData();
    update();
  }
}

function search() {
  const query = searchInp.value.trim().toUpperCase();

  const results = patientList.filter((p) =>
    p.patientName.toUpperCase().includes(query) ||
    String(p.OHIID).includes(query) ||      
    p.case.toUpperCase().includes(query)
  );

  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  if (results.length === 0) {
    tbody.innerHTML = "";
    alert("No patient found!");
  }

  if (results.length > 0) {
    results.forEach((e) => {
      tbody.innerHTML += `
        <tr class="tr">
          <td>${e.date}</td>
          <td>${e.time}</td>
          <td>${e.case}</td>
          <td class="Width">${e.doctoreName}</td>
          <td>${e.patientName}</td>
          <td>${e.patientAge}</td>
          <td>${e.patientgender}</td>
          <td>${e.OPDNUMBER}</td>
          <td>${e.OHIID}</td>
          <td>${e.city}</td>
          <td>${e.state}</td>
          <td>${e.country}</td>
          <td>${e.contectNumber}</td>
          <td><button onclick="EditRow('${e.OHIID}')" class="Edit">Edit</button></td>
          <td><button onclick="deleteRow('${e.OHIID}')" class="Delete">Delete</button></td>
        </tr>`;
    });
    showOpd.classList.remove("hide");
  } else {
    alert("No patient found!");
  }
}





const select = document.querySelectorAll(".select");
select.forEach((e) => {


  e.addEventListener("change", function () {
    if (this.value) {
      this.style.backgroundColor = "#007c9e54"
      this.style.color = "black"

    } else {
      this.style.backgroundColor = "#dc143c5d";
      this.style.color = "black"
      this.value = ''
    }


  })
})



form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (date.value == ''
    || time.value == '' || patientName.value == '' || city.value == '' || country.value == "" || state.value == "" || patientgender.value == "" || contectNumber.value == '' || cases.value == '' || isNaN(contectNumber.value)
  ) {
    checkerror()
  }

  else {
    addpaitent();


    searchbox.classList.remove("hide");
  }
});


const errorDate = document.querySelector(".errorDate");
const errorDoctorName = document.querySelector(".errorDoctorName");
const errorTime = document.querySelector(".errorTime");
const errorCases = document.querySelector(".errorCases");
const errorName = document.querySelector(".errorName");
const errorGender = document.querySelector(".errorGender");
const errorNumber = document.querySelector(".errorNumber");
const errorCity = document.querySelector(".errorCity");
const errorState = document.querySelector(".errorState");
const errorCon = document.querySelector(".errorCon");
const errorAge = document.querySelector(".errorAge");



function checkerror() {
  let valid = true;

  if (date.value == '') {
    errorDate.classList.remove("hide");
    valid = false;
  } else {
    errorDate.classList.add("hide");
  }

  if (time.value == '') {
    errorTime.classList.remove("hide");
    valid = false;
  } else {
    errorTime.classList.add("hide");
  }

  if (doctorename.value == '') {
    errorDoctorName.classList.remove("hide");
    valid = false;
  } else {
    errorDoctorName.classList.add("hide");
  }

  if (cases.value == '') {
    errorCases.classList.remove("hide");
    valid = false;
  } else {
    errorCases.classList.add("hide");
  }

  if (patientName.value == '') {
    errorName.classList.remove("hide");
    valid = false;
  } else {
    errorName.classList.add("hide");
  }

  if (patientgender.value == '') {
    errorGender.classList.remove("hide");
    valid = false;
  } else {
    errorGender.classList.add("hide");
  }

  if (isNaN(patientAge.value) || patientAge.value <= 0 || patientAge.value > 120) {
    errorAge.classList.remove("hide");
    valid = false;
  } else {
    errorAge.classList.add("hide");
  }

  if (contectNumber.value == '' || isNaN(contectNumber.value) || contectNumber.value.length !== 10) {
    errorNumber.classList.remove("hide");
    valid = false;
  } else {
    errorNumber.classList.add("hide");
  }

  if (state.value == '') {
    errorState.classList.remove("hide");
    valid = false;
  } else {
    errorState.classList.add("hide");
  }

  if (city.value == '') {
    errorCity.classList.remove("hide");
    valid = false;
  } else {
    errorCity.classList.add("hide");
  }

  if (country.value == '') {
    errorCon.classList.remove("hide");
    valid = false;
  } else {
    errorCon.classList.add("hide");
  }

  return valid;
}
