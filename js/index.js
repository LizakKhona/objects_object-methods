// const bankAccount = {
//   ownerName: "Dan",
//   accountNumber: 882789,
//   balance: 10000,
//   deposit() {
//     const replenishmentApproval = confirm("Ви впевнені що хочете поповнити баланс?")
//     if (replenishmentApproval === true) {
//       const replenishmentSum = Number(prompt("Введіть сумму поповнення рахунку"));
//       this.balance = this.balance + replenishmentSum;
//       alert(`На вашому рахунку ${this.balance}`);
//     }
//   },
//   withdraw() {
//     const withdrawApproval = confirm("Ви впевнені що хочете зняти готівку?");
//     if (withdrawApproval === true) {
//       const withdrawSum = Number(prompt("Введіть сумму грошей яку ви хочете отримати"));
//       this.balance = this.balance - withdrawSum
//       alert(`На вашому рахунку залишилось ${this.balance}`);
//     }
//   }
// };
// bankAccount.deposit()
// bankAccount.withdraw()


// const weather = {
//   temperature: Number(prompt("Введіть температуру:")),
//   humidity: 70,
//   windSpeed: 5,
//   tempMessage() {
//     if (this.temperature < 0) {
//       alert("температура нижче 0 градусів Цельсія");
//     } else {
//       alert("температура вище 0 градусів Цельсія");
//     }
//   }
// };
// weather.tempMessage()



// const user = {
//   name: prompt("Введіть своє ім'я"),
//   email: prompt("Введіть свій email використовуючи знак @"),
//   password: prompt("Введіть свій пароль довжиною більше ніж 8 знаків"),
//   login() {
//     if (!this.email.includes("@")) {
//       alert("Неправильно написаний email! Використайте знак @");
//     }
//     if (this.password.length < 8) {
//       alert("Короткий пароль! Введіть пароль довжиною більше ніж 8 знаків!")
//     } else {
//       alert("Дані прийняті!");
//     }
//   }
// };
// user.login()



const movie = {
  title: "Bucket List",
  director: "Rob Reiner",
  year: 2007,
  rating: prompt("Введіть рейтінг фільму:"),
  movieRating() {
    if (this.rating > 8) {
      return true
    } else {
      return false
    }
  }
};
console.log(movie.movieRating());
const values = Object.values(movie);
for (let value of values) {
  if (value !== movie.movieRating) {
    console.log(value) 
  }
}