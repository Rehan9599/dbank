import { Actor, HttpAgent } from "@dfinity/agent";
import { idlFactory } from "../../declarations/dbank/service.did.js";
import "../assets/main.css";
import logo from "../assets/dbank_logo.png";

// Set the logo image source
document.addEventListener("DOMContentLoaded", function () {
  const logoImg = document.querySelector('img[alt="DBank logo"]');
  if (logoImg) {
    logoImg.src = logo;
  }
});

let dbank;
const agent = new HttpAgent({
  host: "http://127.0.0.1:8000",
});

// Get canister ID from environment - webpack will inject it
const canisterId = process.env.CANISTER_ID_DBANK;

window.addEventListener("load", async function () {
  await agent.fetchRootKey(); // ✅ safe here

  dbank = Actor.createActor(idlFactory, {
    agent,
    canisterId,
  });

  try {
    const currentAmount = await dbank.checkBalance();
    console.log("Balance:", currentAmount);
    document.getElementById("value").innerText = currentAmount;
  } catch (error) {
    console.error("Error fetching balance:", error);
  }
});

document.querySelector("form").addEventListener("submit", async function(e){
  e.preventDefault();

  console.log("submitted");

  const inputAmount= parseFloat(document.getElementById("input-amount").value);
  const outputAmount= parseFloat(document.getElementById("withdrawal-amount").value);

  if(document.getElementById("input-amount").value.length !=0){
    try {
  await dbank.topUP(inputAmount);
} catch (error) {
  console.error("TopUp failed:", error);
}
  }

if(document.getElementById("withdrawal-amount").value.length !=0){
    try {
  await dbank.withdraw(outputAmount);
} catch (error) {
  console.error("TopUp failed:", error);
}
  }

const currentAmount = await dbank.checkBalance();
document.getElementById("value").innerText=Math.round(currentAmount*100)/100;


document.getElementById("withdrawal-amount").value="";
document.getElementById("input-amount").value="";
  
});