// // let time = document.querySelector(".time")
// // let second = 0;
// // let minuts = 0;
// // let houer = 0;
// // let interver;






// // function start(){
// //   interver = setInterval(() =>{
// //     second++
// //     if (second == 60) {
// //       second = 0;
// //       minuts++;
// //     }
// //     if (minuts == 60) {
// //       minuts = 0;
// //       houer++;
// //     }
// //     time.innerHTML = `${houer} : ${minuts} : ${second}`
// //   } , (1000))
// // }

// // function stop(){
// //     // console.log("stop");
// //     clearInterval(interver)
    
// // }

// // function reset(){
// //     // console.log("rest");
// //     clearInterval(interver)
// //     second = 0;
// //     minuts = 0;
// //     houer = 0;
// //     time.innerHTML= "00:00:00;"
    
// // }




        let second = 0, minute = 0, hour = 0;
        let interval = null;
        const circumference = 2 * Math.PI * 140;

        function updateCircle(s) {
            const progressBar = document.getElementById("progress-bar");
            const offset = circumference - (s / 60) * circumference;
            progressBar.style.strokeDashoffset = offset;
        }

        function start() {
            if (interval) return;
            
            interval = setInterval(() => {
                second++;
                if (second >= 60) {
                    second = 0;
                    minute++;
                }
                if (minute >= 60) {
                    minute = 0;
                    hour++;
                }
                updateDisplay();
                updateCircle(second);
            }, 1000);
        }

        function stop() {
            clearInterval(interval);
            interval = null;
        }

        function reset() {
            stop();
            second = 0; minute = 0; hour = 0;
            updateDisplay();
            updateCircle(0);
        }

        function updateDisplay() {
            document.getElementById("second").innerText = second.toString().padStart(2, '0');
            document.getElementById("minute").innerText = minute.toString().padStart(2, '0');
            document.getElementById("hour").innerText = hour.toString().padStart(2, '0');
        }
    