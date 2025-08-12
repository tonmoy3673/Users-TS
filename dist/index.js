var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
console.log("connected");
// ============ loadUsers =============//
const loadUsers = () => {
    return fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => {
        if (!res.ok) {
            throw new Error("Response not found!");
        }
        else {
            return res.json();
        }
    })
        .catch((err) => {
        if (err instanceof Error) {
            console.error(`Network Error ${err.message}`);
            throw new Error(`Network Error ${err.message}`);
        }
        else {
            console.error("Unknown Error Found");
        }
    });
};
//  ============ displayUsers =========//
const displayUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    const isLoading = document.getElementById("loading");
    const usersContainer = document.getElementById("users-container");
    if (isLoading) {
        isLoading.style.display = "block";
    }
    try {
        const users = yield loadUsers();
        users &&
            users.forEach((user) => {
                const usersDiv = document.createElement("div");
                if (usersDiv) {
                    usersDiv.style.display = "flex";
                    usersDiv.style.flexDirection = "column";
                    usersDiv.style.justifyContent = "center";
                    usersDiv.style.alignItems = "center";
                }
                usersDiv.innerHTML = `
        
        <div>
        <p>ID : ${user === null || user === void 0 ? void 0 : user.id}</p>
        <h4>Name : ${user === null || user === void 0 ? void 0 : user.name}</h4>
        <p>Phone : ${user === null || user === void 0 ? void 0 : user.phone}</p>
        <p>Website : ${user === null || user === void 0 ? void 0 : user.website}</p>
        <div>
        <button id="details-btn-${user === null || user === void 0 ? void 0 : user.id}">Details</button>
        </div>
        </div>

    `;
                usersContainer.appendChild(usersDiv);
                const buttonClick = document.getElementById(`details-btn-${user === null || user === void 0 ? void 0 : user.id}`);
                buttonClick === null || buttonClick === void 0 ? void 0 : buttonClick.addEventListener("click", (e) => __awaiter(void 0, void 0, void 0, function* () {
                    var _a, _b, _c;
                    const data = yield getUsersById(user === null || user === void 0 ? void 0 : user.id);
                    const userInfo = document.createElement("div");
                    userInfo.id = "user-info";
                    const oldData = document.getElementById("user-info");
                    if (oldData) {
                        oldData.remove();
                    }
                    if (userInfo) {
                        userInfo.style.border = "1px solid gray";
                        userInfo.style.paddingLeft = "15px";
                        userInfo.style.borderRadius = "6px";
                    }
                    userInfo.innerHTML = `
        <div>
        <h4 class="user-details">User Details Info</h4>
        <p>ID : ${data === null || data === void 0 ? void 0 : data.id}</p>
        <h4>Name : ${data === null || data === void 0 ? void 0 : data.name}</h4>
        <p>Phone : ${data === null || data === void 0 ? void 0 : data.phone}</p>
        <p>Website : ${data === null || data === void 0 ? void 0 : data.website}</p>
        <p>Address : City : ${(_a = data === null || data === void 0 ? void 0 : data.address) === null || _a === void 0 ? void 0 : _a.city}, Street : ${(_b = data === null || data === void 0 ? void 0 : data.address) === null || _b === void 0 ? void 0 : _b.street} </p>
        <p>Company : ${(_c = data === null || data === void 0 ? void 0 : data.company) === null || _c === void 0 ? void 0 : _c.name}</p>
        </div>
        `;
                    usersContainer.appendChild(userInfo);
                }));
            });
    }
    catch (err) {
        if (err instanceof Error) {
            console.error(`Fetch Error ${err.message}`);
            throw new Error(`Fetch Error ${err.message}`);
        }
        else {
            console.error("Unknown Error Found");
        }
    }
    finally {
        if (isLoading) {
            isLoading.style.display = "none";
        }
    }
});
// ======== getUsersById ==========//
const getUsersById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isLoading = document.getElementById("loading");
    if (isLoading) {
        isLoading.style.display = "block";
    }
    try {
        const response = yield fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            throw new Error("Network Error");
        }
        else {
            const data = yield response.json();
            return data;
        }
    }
    catch (err) {
        if (err instanceof Error) {
            console.error(`Data not Fetch ${err.message}`);
            throw new Error(`Data not Fetch ${err.message}`);
        }
    }
    finally {
        if (isLoading) {
            isLoading.style.display = "none";
        }
    }
});
displayUsers();
export {};
//# sourceMappingURL=index.js.map