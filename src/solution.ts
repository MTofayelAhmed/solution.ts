

function formatValue(val: string | number | boolean): string | number | boolean {
  
  if (typeof val === 'string') {
    return val.toUpperCase();
  }
  else if (typeof val === 'number') {
    return val * 10;
  }
  else if (typeof val === 'boolean') {
     return !val;
  }
throw new Error("not expected type")

}


function getLength(value: string | any[]): number {

  if (typeof value === 'string') {
    return value.length;
  }

 
  if (Array.isArray(value)) {
    return value.length;
  }

  throw new Error("Input must be a string or an array.");
}


class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}







interface Item {
  title: string;
  rating: number; 
}
function filterByRating(items:Item[]): Item[] {
 return items.filter(item => item.rating >= 4);
}

const books: Item[] = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
  { title: 'Book D', rating: 3.99 } 
];




interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.isActive === true);
}
const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
  { id: 4, name: 'Farah', email: 'farah@example.com', isActive: false },
];




interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book) {
  const status = book.isAvailable ? 'Yes' : 'No';
  const result = `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${status}`;
  console.log(result);
}

const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};





function getUniqueValues(arr1: (number | string)[], arr2: (number | string)[]): (number | string)[] {
  const result: (number | string)[] = [];

  function isAvailable(value: number | string): boolean {
    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) {
        return true;
      }
    }
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (!isAvailable(arr1[i])) {
      result.push(arr1[i]);
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    if (!isAvailable(arr2[i])) {
      result.push(arr2[i]);
    }
  }

  return result;
}



type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number; // optional
};

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) {
    return 0;
  }

  return products
    .map((item) => {
      const realPrice = item.price * item.quantity;

     
      if (item.discount) {
        const discountAmount = realPrice * (item.discount / 100);
        return realPrice - discountAmount;
      }
      return realPrice;
    })
    .reduce((total, current) => total + current, 0);
}
