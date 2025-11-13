// const formRegistration = document.getElementById("formRegistration")


// const inputs = [
//     {name: "id",type: "text",placeholder: "id", label: "id"},
//     {name: "name",type: "text",placeholder: "الاسم", label: "الاسم"},
//     {name: "phone",type: "number",placeholder: "رقم الجوال",label: "رقم الجوال"},
//     {name: "phone",type: "number",placeholder: "رقم الجوال",label: "رقم الجوال"},
// ]
// formRegistration.innerHTML = inputs.map((item)=>(
//     `<div class="form-group">
//         <label for="${item.name}">${item.label}</label>
//         <input type="${item.type}" class="form-control" id="${item.name}" placeholder="${item.placeholder}">
//     </div>
//     `
// )).join("")

document.getElementById("dataForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: e.target.name.value,
    email: e.target.email.value,
    phone: e.target.phone.value,
  };

  const response = await fetch("http://localhost:5000/export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  alert(result.message);

  e.target.reset();
});
