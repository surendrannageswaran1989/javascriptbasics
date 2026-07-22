//Create a string
const userName = 'standard_user';
const password = 'secret_sauce';
const expectedTitle = 'QA Demo';

console.log(userName);
console.log(typeof userName);
console.log(typeof password);
console.log(typeof expectedTitle);

//string methods
const pageTitle = ' QA Demo ';
const email = 'Surendran.n@ideagen.com';
const actualTitle = ' QA Demo ';
const expected = 'QA Demo';
console.log(actualTitle === expected);
console.log(actualTitle.trim() === expected);

// Template Literals

const name = 'Standard_user';
const url = 'QAdemo.com';
const info = `I logged as ${name} from ${url}`;
console.log(info);

//.length() method - count characters
console.log(pageTitle.length);

//.includes() method does text contains this?
console.log(pageTitle.includes('Demo'));
console.log(email.includes('@'));
console.log(pageTitle.includes('products'));

//.trim() method remove spaces start and end
console.log(pageTitle.trim());


//.toUpperCase() method / .toLowerCase() method
console.log(email.toUpperCase());
console.log('SURENDRAN'.toLowerCase());

//.startsWith() // .endsWith()
console.log(email.startsWith('Surendran'));
console.log(email.endsWith('.com'));


// Numbers
const age = 36;
const price = 22999.00;
const cartCount = 1;
const timeout = 3000;

console.log(age, price, cartCount, timeout);
console.log(typeof price);
console.log(typeof timeout);

const itemCount = 5;
const itemCountStr = '2';

console.log(itemCount + 5);
console.log(itemCountStr + 5);

console.log(itemCount === 5);
console.log(itemCountStr === 2);
console.log(itemCountStr === '2');

//Converting types string to number
const strNumber = '10';
const strFloat = '10.5';
const strPixel = '10px';

const number = Number(strNumber);
const float = parseFloat(strFloat);
const pixel = parseInt(strPixel);

console.log(number, typeof number);
console.log(float, typeof float);
console.log(pixel, typeof pixel);

//Converting types number to string

const totalNumberOfProducts = 9;

const totalNumberOfProductsStr = String(totalNumberOfProducts);
console.log(totalNumberOfProductsStr, typeof totalNumberOfProductsStr)

//Boolean types

const isAdmin = true;
const hasPermission = false;
const canAccess = true;

console.log(isAdmin, typeof isAdmin);
console.log(hasPermission, typeof hasPermission);
console.log(canAccess, typeof canAccess);

//comparison creates boolean values

const expectedPageTitle = 'QA Demo';
const actualPageTitle = 'QA Demo';
const expectedTotalNumberOfProducts = 9;
const actualTotalNumberOfProducts = 1;

console.log(expectedPageTitle === actualPageTitle);
console.log(expectedTotalNumberOfProducts >=9);
console.log(expectedTotalNumberOfProducts < actualTotalNumberOfProducts);
console.log('Standard_user' === 'Locked_user');

//undefined vs null

let hasErrorMessage; //undefined
const SignerName = null; //intentionally empty value

console.log(hasErrorMessage);
console.log(SignerName);

console.log(typeof hasErrorMessage);
console.log(typeof SignerName);

//type checking

const accountHolderName = 'Surendran';
const phoneNumber = 9659934642;
const isActive = true;
let accountBalance;
const HasNetBanking = null;

console.log(typeof accountHolderName);
console.log(typeof phoneNumber);    
console.log(typeof isActive);
console.log(typeof accountBalance);
console.log(typeof HasNetBanking);

//Exercise1: create and print type of for
myuserName = 'standard_user';
myPassword = 'secret_sauce';
myExpectedTitle = 'QA Demo';

console.log(typeof myuserName);
console.log(typeof myPassword);
console.log(typeof myExpectedTitle);

//Exercise2: print the length of the page title and check if it includes 'swag' and trim the page title and check if it ends with '.com'
const currentPageTitle = ' Swag Labs - Products ';
const currentEmail = 'Surendran.n@ideagen.com';
console.log(currentPageTitle.length);
console.log(currentPageTitle.includes('Swag'));
console.log(currentPageTitle.trim());
console.log(currentEmail.endsWith('.com'));

//Exercise3: Add 5 to each and print both numbers
const quantity = 10;
const quantityStr = '10';
console.log(quantity + 5);
console.log(quantityStr + 5);

//Exercise4:
const addedQuantity = '42';
const addedQuantityStr = Number(addedQuantity);
console.log(typeof addedQuantityStr);

const pricePerItem = '3.14';
const pricePerItemStr = parseFloat(pricePerItem);
console.log(typeof pricePerItemStr);

const logoPixel = '50px';
const logoPixelStr = parseInt(logoPixel);
console.log(typeof logoPixelStr);


//Exercise5:
const isLoggedIn = true;
const hasCartItems = false;
const canCheckout = true;
console.log(typeof isLoggedIn);
console.log(typeof hasCartItems);
console.log(typeof canCheckout);
console.log(isLoggedIn && canCheckout);


//Exercise6:
const siteUrl = 'https://qademo.com/catalog';
const expectedUrl = 'catalog';
const actualErrorMessage = ' Page not found ';
const expectedErrorMessage = 'Page does not exist';

console.log(siteUrl.includes(expectedUrl));
console.log(actualErrorMessage.trim() === expectedErrorMessage);
