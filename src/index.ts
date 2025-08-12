console.log("connected");

// =========== Users interface =======//

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

interface Users {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

// ============ loadUsers =============//
const loadUsers = (): Promise<Users[]> => {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Response not found!");
      } else {
        return res.json();
      }
    })

    .catch((err: unknown) => {
      if (err instanceof Error) {
        console.error(`Network Error ${err.message}`);
        throw new Error(`Network Error ${err.message}`);
      } else {
        console.error("Unknown Error Found");
      }
    });
};

//  ============ displayUsers =========//
const displayUsers = async (): Promise<void> => {
  const isLoading = document.getElementById("loading") as HTMLElement;
  const usersContainer = document.getElementById(
    "users-container"
  ) as HTMLElement;
  if (isLoading) {
    isLoading.style.display = "block";
  }
  try {
    const users: Users[] = await loadUsers();

    users &&
      users.forEach((user) => {
        const usersDiv = document.createElement("div") as HTMLElement;
        if (usersDiv) {
          usersDiv.style.display = "flex";
          usersDiv.style.flexDirection = "column";
          usersDiv.style.justifyContent = "center";
          usersDiv.style.alignItems = "center";
        }

        usersDiv.innerHTML = `
        
        <div>
        <p>ID : ${user?.id}</p>
        <h4>Name : ${user?.name}</h4>
        <p>Phone : ${user?.phone}</p>
        <p>Website : ${user?.website}</p>
        <div>
        <button id="details-btn-${user?.id}">Details</button>
        </div>
        </div>

    `;
        usersContainer.appendChild(usersDiv);

        const buttonClick = document.getElementById(`details-btn-${user?.id}`);
        buttonClick?.addEventListener("click", async (e) => {
          const data = await getUsersById(user?.id);

          const userInfo = document.createElement("div") as HTMLElement;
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
        <p>ID : ${data?.id}</p>
        <h4>Name : ${data?.name}</h4>
        <p>Phone : ${data?.phone}</p>
        <p>Website : ${data?.website}</p>
        <p>Address : City : ${data?.address?.city}, Street : ${data?.address?.street} </p>
        <p>Company : ${data?.company?.name}</p>
        </div>
        `;
          usersContainer.appendChild(userInfo);
        });
      });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(`Fetch Error ${err.message}`);
      throw new Error(`Fetch Error ${err.message}`);
    } else {
      console.error("Unknown Error Found");
    }
  } finally {
    if (isLoading) {
      isLoading.style.display = "none";
    }
  }
};

// ======== getUsersById ==========//
const getUsersById = async (id: number): Promise<Users | any> => {
  const isLoading = document.getElementById("loading") as HTMLElement;
  if (isLoading) {
    isLoading.style.display = "block";
  }

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    if (!response.ok) {
      throw new Error("Network Error");
    } else {
      const data: Users = await response.json();
      return data;
    }
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(`Data not Fetch ${err.message}`);
      throw new Error(`Data not Fetch ${err.message}`);
    }
  } finally {
    if (isLoading) {
      isLoading.style.display = "none";
    }
  }
};

displayUsers();
