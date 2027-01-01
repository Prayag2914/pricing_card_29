const billingToggle=document.getElementById("billing-toggle");
const amounts=document.querySelectorAll(".amount");
const periods=document.querySelectorAll(".period")

billingToggle.addEventListener("change",()=>{
     const isYearly=billingToggle.checked;
amounts.forEach((amount)=>{
   if(isYearly){
    amount.textContent=amount.dataset.yearly;
   }
   else{
    amount.textContent=amount.dataset.monthly
   }
});
periods.forEach((period)=>{
    period.textContent=isYearly? "/year":"/month"
});
});
    