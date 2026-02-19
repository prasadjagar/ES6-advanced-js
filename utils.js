// utils.js

export const getActiveUsers = (users) =>
  users.filter(user => user.active);

export const getAverageAge = (users) => {
  const total = users.reduce((sum, { age }) => sum + age, 0);
  return users.length ? (total / users.length).toFixed(1) : 0;
};
