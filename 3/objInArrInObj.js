company = {
  companyName: "Healthy Candy",
  activities: ["food manufactoring","improving kids health", "manufactoring toys"],
  address: [{
    street: "2nd street",
    number: "123",
    zipcode: "33116",
    city: "Miami",
    state: "Florida"
  },
  {
    street: "1st West avenue",
    number: "5",
    zipcode: "75001",
    city: "Addison",
    state: "Texas"
  }],
  yearOfEstablishment: 2021
}

let streetName = company.address[0].street;


console.log(company);
console.log(streetName);