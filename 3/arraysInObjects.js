// Arrays in objects

let company = {
  companyName: "Healthy Candy",
  activities: ["food manufactoring", "improving kids health", "manufactoring toys"],
  address: {
    street: "2nd street",
    number: "123",
    zipcode: "33116",
    city: "Miami",
    state: "Florida"
  },
  yearOfEstablishment: 2021
}

company.address.zipcode = "33117";
company["address"]["number"] = "100";


let activity = company.activities[1];

console.log(activity);