let height = document.getElementById('height')
let weight = document.getElementById('weight')
let btn = document.querySelector('.btn')
let output = document.querySelector('h2')
let data = document.querySelector('.data')
let date = document.querySelector(".date")
let bmi_container = document.querySelector(".bmi-container")
let result =null;
function userVal() {
    let heightVal = height.value;
    let weightVal = weight.value;
    if (heightVal && weightVal) {
        let heightMeter = heightVal/100;
        result = weightVal/(heightMeter*heightMeter)
        output.innerText = `${Number(result.toFixed(2))} kg/m2`;
        
    }else{
        output.innerText = "Enter the Value"
    }
    
    
}
btn.addEventListener('click',()=>{
 userVal()
 if (result<18.5) {
    data.innerText = 'Your are Under-Weight'
    
 } else if(result>18.5 && result<24.9 ){
   data.innerText = 'Your are Normal'  
 }
  else if(result>25 && result<29.9 ){
   data.innerText = 'Your are Over_Weight'  
 }
  else {
   data.innerText = 'Your are Obese'  
 }
})
 
setInterval(function(){
  let datee = new Date().toLocaleTimeString();
  date.innerText = datee
},1000)

 
