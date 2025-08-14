
const registerBtn=document.getElementById('registerBtn');
const registerForm2 = document.getElementById('registerForm');
const toast = document.getElementById('toast');
function getFormData(form) {
  const inputs = form.querySelectorAll('input');
  const data = {};

  inputs.forEach(input => {
    const name = input.name;
    data[name] = input.value;
  });

  return data;
}
registerBtn.addEventListener('click',(e)=>{
    e.preventDefault();
  const data= getFormData(registerForm2);

  console.log(data);
fetch('http://localhost:5000/user',{
    method:'POST',
    headers:{
        'Content-Type':'application/json'
    },
    body:JSON.stringify(data)
}).then(response=>{
       return response.json().then(result => {
      if (!response.ok) {
        showToast(result.message || "Something went wrong!");
        throw new Error(result.message || "Something went wrong!");
      }
      showToast(result.message);
    switchToLogin()
});
})
.catch((err)=>{
showToast(err.message);
});
})



function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('opacity-0');
  toast.classList.add('opacity-100');

  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0');
  }, 3000);
}

// //http://localhost:5000/getUser
// fetch('http://localhost:5000/user',{
//     method:'POST',
//     headers:{
//         'Content-Type':'application/json'
//     },
//     body:JSON.stringify()
// })
// .then(response=>{
// })
// .catch((err)=>{

// });