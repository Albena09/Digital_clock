function myTime() {
  let myDate = new Date();
  let hr,
    min =
      myDate.getMinutes() < 10
        ? "0" + myDate.getMinutes()
        : myDate.getMinutes(),
    sec =
      myDate.getSeconds() < 10
        ? "0" + myDate.getSeconds()
        : myDate.getSeconds();
  m = myDate.getHours() >= 12 ? "pm" : "am";

  // conditions ===========

  if (myDate.getHours() == 0) {
    hr = 12;
  } else if (myDate.getHours() > 12) {
    hr = myDate.getHours() - 12;
  } else {
    hr = myDate.getHours();
  }

  let currentTime = hr + " : " + min + " : " + sec;

  document.getElementsByClassName("hour")[0].textContent = currentTime;
  document.getElementsByClassName("month")[0].textContent = m;

  let myDay = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    mymonth = [
      "January ",
      "February",
      "March ",
      "April ",
      "May ",
      "June ",
      "July ",
      "August ",
      "September ",
      "October ",
      "November ",
      "December ",
    ],
    day = myDate.getDate();

  let currentDate =
    myDay[myDate.getDay()] + ", " + mymonth[myDate.getMonth()] + day;

  document.getElementsByClassName("date")[0].textContent = currentDate;
}

myTime();

// updating every seconds =======
setInterval(function () {
  myTime();
}, 1000);
