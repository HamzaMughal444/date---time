// Custom Date Formatter
// Write a function that takes a Date object and returns a formatted string like:
// "Saturday, 9 August 2025".

// function Date(dateobj){
//     let weekDay = new Date().getDay()
//     let day = new Date().getDay()
//     let month = new Date().getMonth()
//     let year = new Date().getFullYear()

//     return `${weekDay} ${day} ${month} ${year}`

// }
// console.log(Date());

//  Elapsed Time in Minutes
// Given two timestamps, calculate how many minutes have passed between them.

// let start = new Date("2025, 09, 20 ,9:00")
// let end = new Date("2025, 09, 20 11:30")

// let minutes = (end - start) / (1000 * 60)

// console.log(minutes);

// Get First Day of Current Month
// Return the date of the first day of the current month.

// let date = new Date();
// let month = new Date().getMonth()
// let year = new Date().getFullYear()

// let now =   new Date(year , month -2, 1)

// console.log(now.toDateString());

// Get Last Day of Current Month
// Write a function that returns the last date (e.g., 31, 30, or 28/29) of the current month.

// function lastDay(){
//     let date = new Date();
//     let month = new Date().getMonth();
//     let year = new Date().getFullYear();
//         let now = new Date(year, month , 0).getDate();

//     console.log(now);
// }

// lastDay()

// Age Calculator from Full Birthdate
// Create a function that accepts a full birthdate (YYYY-MM-DD) and calculates the age in
// years, months, and days.

// function calculateAge(birthdate){
//     let birth = new Date(birthdate)

//     let day = new Date()

//     let year = day.getFullYear() - birth.getFullYear()
//     let month = day.getMonth() - birth.getMonth()
//     let days = day.getDay() - birth.getDay()

//     if(month < 0){
//         year--
//         month += 12;
//     }

//     if(days < 0){
//         month--
//     }

//     let lastMonth = new Date(day.getFullYear(), new Date(day.getMonth()) , 0)
//     days += lastMonth.getDate()

//     return `${year} year ${month} month ${days} day`
// }

// console.log(calculateAge("2004, 11 , 03"));

// Human-Friendly "Time Ago"
// Create a function that returns strings like:
// ○ "Just now"
// ○ "5 minutes ago"
// ○ "2 hours ago"
// ○ "1 day ago" based on a past timestamp.

// function timeAgo(pastTimestamp) {
//   let past = new Date(pastTimestamp);
//   let now = new Date();

//   let diff = (now - past) / 1000;

//   if (diff < 60) {
//     return "Just now";
//   }

//   if (diff < 3600) {
//     let minutes = Math.floor(diff / 60);
//     return minutes + " minutes ago";
//   }

//   if (diff < 86400) {
//     let hours = Math.floor(diff / 3600);
//     return hours + " hours ago";
//   }

//   let days = Math.floor(diff / 86400);
//   return days + " days ago";
// }

// console.log(timeAgo("2025-09-20T11:30:00"));

// Time Difference in Hours and Minutes
// Given two dates, return the difference in hours and minutes, like: "3 hours 25
// minutes".

// function timeDiff(startDate, endDate) {
//   let start = new Date(startDate);
//   let end = new Date(endDate);

//   let diffMs = end - start;
//   let totalMinutes = Math.floor(diffMs / (1000 * 60));
//   let hours = Math.floor(totalMinutes / 60);
//   let minutes = totalMinutes % 60;
//   return hours + " hours " + minutes + " minutes";
// }

// console.log(timeDiff("2025-09-20T10:00:00", "2025-09-20T13:25:00"));


// Check if Date is Weekend or Weekday 
// Write a function that returns "Weekend" or "Weekday" based on a given date string.

// function checkDay(dateString) {
//   let date = new Date(dateString); 
//   let day = date.getDay(); 

//   if (day === 0 || day === 6) {
//     return "Weekend";
//   } else {
//     return "Weekday";
//   }
// }


// console.log(checkDay("2025-09-20")); 
// console.log(checkDay("2025-09-18")); 


//  Monthly Calendar Dates 
// Return an array of all dates in the current month (e.g., ['01-08-2025', 
// '02-08-2025', ...]). 

// function getCurrentMonthDates() {
//   let today = new Date();
//   let year = today.getFullYear();
//   let month = today.getMonth(); 

//   let lastDay = new Date(year, month + 1, 0).getDate();
//   let dates = [];

//   for (let i = 1; i <= lastDay; i++) {
//     let d = i;
//     if (i < 10) {
//       d = '0' + i; 
//     }

//     let m = month + 1;
//     if (m < 10) {
//       m = '0' + m; 
//     }

//     dates.push(d + '-' + m + '-' + year);
//   }

//   return dates;
// }

// console.log(getCurrentMonthDates());




//  Convert UTC Date to Local Time 
// Given a UTC date string, convert it to local date/time format. 


// function convertUTCtoLocal(utcString) {

//   let date = new Date(utcString);

//   return date.toLocaleString(); 
// }


// console.log(convertUTCtoLocal("2025-09-20T12:00:00Z"));



//  Measure Function Execution Time 
// Use Date.now() to measure how long a loop/function takes to execute.

// let start = Date.now(); 


// for (let i = 0; i < 1000000; i++) {}

// let end = Date.now();   

// console.log(  start);
// console.log(   end);
// console.log( (end - start) + " ms");
