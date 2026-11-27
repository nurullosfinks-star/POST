
const API = "http://localhost:8008/users";

const postsContainer = document.getElementById("postsContainer");

// GET - Barcha userlarni olish
async function GetUsers() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Ma'lumotlarni olishda xatolik!");
        }

        const users = await response.json();

        ShowUsers(users);

    } catch (error) {
        console.error("GET Error:", error);
    }
}


// POST - Yangi user qo'shish
async function PostUser() {
    try {
        const name = document.getElementById("userName").value.trim();
        const age = Number(document.getElementById("userAge").value);
        const email = document.getElementById("userEmail").value.trim();
        const city = document.getElementById("userCity").value.trim();
        const role = document.getElementById("userRole").value.trim();
        const image = document.getElementById("userImage").value.trim();

        if (!name || !age || !email || !city || !role || !image) {
            alert("Iltimos, barcha inputlarni to'ldiring!");
            return;
        }

        const newUser = {
            name,
            age,
            email,
            city,
            role,
            image
        };

        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });

        if (!response.ok) {
            throw new Error("Post yaratilmadi!");
        }

        alert("Post muvaffaqiyatli yaratildi!");

        // Inputlarni tozalash
        document.getElementById("postForm").reset();

        // Cardlarni yangilash
        GetUsers();

    } catch (error) {
        console.error("POST Error:", error);
        alert("Xatolik yuz berdi!");
    }
}


// CARD - Userlarni ekranga chiqarish
function ShowUsers(users) {

    postsContainer.innerHTML = "";

    if (users.length === 0) {
        postsContainer.innerHTML = `
            <p class="empty-message">Hozircha postlar mavjud emas.</p>
        `;
        return;
    }

    users.forEach(user => {

        const card = document.createElement("div");
        card.className = "user-card";

        const image = document.createElement("img");
        image.className = "user-image";
        image.src = user.image;
        image.alt = user.name;
        image.onerror = () => {
            image.src = "https://placehold.co/400x250?text=No+Image";
        };

        const info = document.createElement("div");
        info.className = "user-info";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const role = document.createElement("span");
        role.className = "user-role";
        role.textContent = user.role;

        const details = document.createElement("div");
        details.className = "user-details";

        const age = document.createElement("p");
        age.textContent = `🎂 Age: ${user.age}`;

        const email = document.createElement("p");
        email.textContent = `✉️ ${user.email}`;

        const city = document.createElement("p");
        city.textContent = `📍 ${user.city}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete Post";

        deleteBtn.addEventListener("click", () => {
            DeleteUser(user.id);
        });

        info.append(name, role, details);
        details.append(age, email, city);
        info.append(deleteBtn);

        card.append(image, info);

        postsContainer.append(card);
    });
}


// DELETE - Userni o'chirish
async function DeleteUser(id) {

    const confirmDelete = confirm("Bu postni o'chirmoqchimisiz?");

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("O'chirishda xatolik!");
        }

        alert("Post o'chirildi!");

        GetUsers();

    } catch (error) {
        console.error("DELETE Error:", error);
    }
}


// Sayt ochilganda barcha postlarni chiqarish
GetUsers();
