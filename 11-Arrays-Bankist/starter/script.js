'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
containerApp.style.opacity = 1;
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

// ========== map, filter, reduce ==============

// username = initials of each user

// Get the intials in lowercase of any user
function getInitials(word) {
  return word
    .toLowerCase() // nicholas sily vasconcellos
    .split(' ') // [nicholas, sily, vasconcellos]
    .map(x => x[0]) // [n,s,v]
    .join(''); // nsv
}

// Add the initials as a username prop to each account
accounts.forEach(acc => (acc['username'] = getInitials(acc.owner)));

console.log('\n\n');
console.log(accounts);
console.log('\n\n');

// Get only the deposit movements (> 0)
const deposit = movements.filter(x => x > 0);
console.log('\n');
console.log('Deposits:');
console.log(deposit);

const withdrawals = movements.filter(x => x < 0);
console.log('\n');
console.log('Withdrawals: ');
console.log(withdrawals);

// Get the Net Balance after all movements
const balance = movements.reduce((sum, x) => sum + x, 0);

console.log('\n');
console.log('Balance:');
console.log(balance);

// Set label balance.textContent to the balance, add euro sign

// Get the max value of the result

const max = movements.reduce(
  (max, curr) => (curr > max ? curr : max),
  movements[0],
);

// Calculate the display summary

function calcDisplaySummary(movements) {
  // Positive movements, sum them, place it on the summary-value_in html

  const income = movements.filter(x => x > 0).reduce((sum, x) => (sum += x), 0);

  labelSumIn.textContent = `${income} €`;

  const spent = movements.filter(x => x < 0).reduce((sum, x) => (sum += x), 0);
  labelSumOut.textContent = `${Math.abs(spent)} €`;

  // Assume interest paid on each deposit, get total interest paid
  const interest = movements
    .filter(x => x > 0)
    .map(x => x * 0.012)
    .reduce((sum, x) => sum + x, 0);

  labelSumInterest.textContent = `${Math.abs(interest)} €`;
}

calcDisplaySummary(account1.movements);

// Bad practice to chainmethods that mutate (Reverse, splice)
// Chaining on huge arrays is bad for performancej
