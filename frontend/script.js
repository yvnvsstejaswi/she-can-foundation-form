const form =
document.getElementById("contactForm");

const result =
document.getElementById("result");

const message =
document.getElementById("message");

const counter =
document.getElementById("counter");

const loader =
document.getElementById("loader");

const btnText =
document.getElementById("btnText");

message.addEventListener(
"input",
() => {

counter.innerText =
`${message.value.length} / 200 Characters`;

}
);

form.addEventListener(
"submit",
async (e) => {

e.preventDefault();

loader.style.display =
"inline-block";

btnText.style.display =
"none";

const data = {

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

message:
document.getElementById("message").value

};

try {

const response =
await fetch(
"http://localhost:5000/api/submit",
{
method: "POST",

headers: {
"Content-Type":
"application/json"
},

body:
JSON.stringify(data)
}
);

const res =
await response.json();

result.innerHTML =
"✅ Form Submitted Successfully!";

result.style.color =
"#00ff88";

result.style.marginTop =
"20px";

result.style.padding =
"15px";

result.style.borderRadius =
"10px";

result.style.background =
"rgba(255,255,255,0.15)";

form.reset();

counter.innerText =
"0 / 200 Characters";

}
catch (error) {

result.innerHTML =
"❌ Submission Failed";

result.style.color =
"#ff4d4d";

}
finally {

loader.style.display =
"none";

btnText.style.display =
"inline";

}

}
);