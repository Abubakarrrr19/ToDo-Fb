import { addDoc, collection, db, deleteDoc, doc, onSnapshot, query, updateDoc } from "./config.js";

const list = document.getElementById('listinp');
let currentID = null
let userInp1 = document.getElementById('inp');
async function startFunc() {
    var userInput = userInp1.value;
    if (userInput === "") {
        showMessage("⚠️ Please enter something", "red");
    }

    else {
        try {
            const docRef = await addDoc(collection(db, "ToDoTask"), {
                userTask: userInput
            });
            console.log("Document written with ID: ", docRef.id);
        } catch (e) {
            console.error("Error adding document: ", e);
        }

        showMessage("✅ Item added!", "green");

    }
    userInp1.value = ""
}
let addBtn = document.getElementById('btnfunc')
addBtn.addEventListener('click', startFunc)
let updateBtn = document.getElementById('uptbtnfunc');

addBtn.style.display = "block";
updateBtn.style.display = "none";

function renderTask() {
 
    const q = query(collection(db, "ToDoTask"));
    onSnapshot(q, (querySnapshot) => {
        list.innerHTML = "";
        querySnapshot.forEach((docSnap) => {
            let task = docSnap.data();
            let taskID = docSnap.id;

            list.innerHTML += `
              <li data-id="${taskID}">
                ${task.userTask}
                <div class="action-buttons">
                  <button class="edit-btn">✏️ Edit</button>
                  <button class="delete-btn">🗑️ Delete</button>
                </div>
              </li>`;
        });

        // Event delegation
        list.querySelectorAll(".delete-btn").forEach((btn) => {
            btn.addEventListener("click", async (e) => {
                let id = e.target.closest("li").dataset.id;
                await deleteDoc(doc(db, "ToDoTask", id));
            });
        });

        list.querySelectorAll(".edit-btn").forEach((btn) => {
 
            btn.addEventListener("click", (e) => {
                updateBtn.style.display = "block";
                addBtn.style.display = "none"
                let li = e.target.closest("li");
                userInp1.value = li.firstChild.textContent.trim();
                currentID = li.dataset.id;
            });
        });
    });

}

async function updateTask() {
    const docRef = doc(db, "ToDoTask", currentID);
    var userInputTwo = userInp1.value;

    // Set the "capital" field of the city 'DC'
    await updateDoc(docRef, {
        userTask: userInputTwo
    });
    updateBtn.style.display = 'none'
    addBtn.style.display = 'block'
    userInp1.value = ''
}
updateBtn.addEventListener('click', updateTask)

renderTask()

function showMessage(text, color) {
    message.innerText = text;
    message.style.color = color;

    setTimeout(() => {
        message.innerText = "";
    }, 3000);
}