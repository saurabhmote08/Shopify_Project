const BASE_URL = "http://localhost:3000";

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/loginuser`);
  return await response.json();
}

export async function createUser(data) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return await response.json();
}

export async function deleteUser(id) {
  const response = await fetch(`${BASE_URL}/deleteById/${id}`, {
    method: "DELETE"
  });

  return await response.json();
}