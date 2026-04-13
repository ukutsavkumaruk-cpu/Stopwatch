let  display = document.querySelector(".display")
let strt_stp_btn = document.querySelector(".strt_stp_btn")
let video = document.getElementById("bg-video");

display.innerText = "0.00";

let Time_diff, start_time = 0, id = 0;
let store_time = 0;
strt_stp_btn.addEventListener("click",(val) => {

    let btn = val.target.getAttribute("id");
    console.log(btn)
    if(btn === 'start')
    {   
        
        
        if(!id)
        {
            video.play();
            start_time = Date.now()
            
            
            setTimeout(()=>{
                video.pause();
            },6900)
            
            id = setInterval(()=>{
                

                let curr_time = Date.now();

                Time_diff = (store_time+(curr_time - start_time))/1000;

                display.innerHTML = `<b>${Time_diff.toFixed(2)}</b>`

            },100);
       }
    }
     
    else if(btn === 'stop')
    {
        clearInterval(id)

        store_time = store_time + (Date.now() - start_time);
        
        id = null;

        video.pause();

        console.log("Stopped");
    }
    else if(btn === 'reset')
     {
        clearInterval(id)

        video.currentTime = 0;

        id = null;

        display.innerText = "0.00";

        console.log("reset")
        
        store_time = 0;
     }


})
