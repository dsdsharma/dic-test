const express = require("express");

const app = express();

const usersList = [
  { name: "deepak", city: "delhi" },
  { name: "deepak", city: "chennai" },
];

function getUsersFromCity(users, cityPrefix) {
  let response = [];
  response = users.filter((user) => user.city.startsWith(cityPrefix));
  return response;
}

app.get("/", (req, res) => {
  const cityName = req.query?.city ?? "";
  const response = getUsersFromCity(usersList, cityName);
  res.send(response);
});
app.listen(3000, () => {
  console.log("App has started");
});
