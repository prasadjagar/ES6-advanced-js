// api.js
import users from "./users.js";

export const fetchUsers = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 800);
  });
};
