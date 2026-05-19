db.createCollection("books");
db.createCollection("authors");
db.createCollection("members");
db.createCollection("orders");

db.books.insertOne({
  authors: "Boleslaw Prus",
  title: "Pharaoh",
  year: 1895,
  genres: "historical fiction, novel",
  quantity: 47,
});

db.books.insertOne({
  authors: "Mikhail Bulgakov",
  title: "The Master and Margarita",
  year: 1967,
  genres: "magical realism, satire, philosophy",
  quantity: 67,
});

db.books.insertOne({
  authors: "Homer",
  title: "The Iliad",
  year: -750,
  genres: "epic poetry, mythology, ancient literature",
  quantity: 31,
});

db.books.insertOne({
  authors: "Fyodor Dostoevsky",
  title: "Crime and Punishment",
  year: 1866,
  genres: "psychological fiction, philosophical novel",
  quantity: 29,
});

db.books.insertOne({
  authors: "Mary Shelley",
  title: "Frankenstein",
  year: 1818,
  genres: "gothic, horror, science fiction",
  quantity: 33,
});

db.books.insertOne({
  authors: "George Orwell",
  title: "1984",
  year: 1949,
  genres: "dystopian, political fiction, social science fiction",
  quantity: 10,
});

db.books.insertOne({
  authors: "Gabriel Garcia Marquez",
  title: "One Hundred Years of Solitude",
  year: 1967,
  genres: "magical realism, family saga",
  quantity: 40,
});

db.books.insertOne({
  authors: "Mikhail Bulgakov",
  title: "Heart of a Dog",
  year: 1925,
  genres: "satire, science fiction, political allegory",
  quantity: 25,
});

db.books.insertOne({
  authors: "Jane Austen",
  title: "Sense and Sensibility",
  year: 1811,
  genres: "romance, classic, drama",
  quantity: 33,
});

db.books.insertOne({
  authors: "Ray Bradbury",
  title: "Fahrenheit 451",
  year: 1953,
  genres: "dystopian, science fiction",
  quantity: 13,
});

db.books.insertOne({
  authors: "Leo Tolstoy",
  title: "War and Peace",
  year: 1869,
  genres: "historical fiction, epic, classic",
  quantity: 20,
});

db.authors.insertMany([
  {
    name: "Mikhail Bulgakov",
    date_of_birth: 1891,
    genre: "satire, magical realism",
  },
]);

db.authors.insertMany([
  { name: "Boleslaw Prus", date_of_birth: 1847, genre: "historical fiction" },
  {
    name: "Fyodor Dostoevsky",
    date_of_birth: 1821,
    genre: "psychological fiction, philosophy",
  },
  {
    name: "Homer",
    date_of_birth: -800,
    genre: "epic poetry",
  },
  {
    name: "George Orwell",
    date_of_birth: 1903,
    genre: "dystopian, political fiction",
  },
]);

db.authors.insertOne({
  name: "Ray Bradbury",
  date_of_birth: 1920,
  genre: "science fiction, fantasy",
});

db.authors.insertOne({
  name: "Jane Austen",
  date_of_birth: 1775,
  genre: ["romance", "classic", "novel"],
});

db.authors.insertOne({
  name: "Leo Tolstoy",
  date_of_birth: 1828,
  genre: ["historical fiction", "novel", "classic"],
});

db.authors.insertMany([
  {
    name: "Gabriel Garcia Marquez",
    date_of_birth: 1927,
    genre: ["magical realism", "novel"],
  },
  {
    name: "Mary Shelley",
    date_of_birth: 1797,
    genre: ["gothic", "horror", "science fiction"],
  },
]);

db.members.insertOne({
  name: "Zorro",
  age: 30,
  member_with: 9 + " september " + 20025,
});

db.members.insertMany([
  { name: "James", age: 28, member_with: 10 + " january " + 20025 },
  { name: "Mary", age: 25, member_with: 11 + " june " + 20025 },
  { name: "John", age: 32, member_with: 12 + " december " + 20025 },
  { name: "Jane", age: 27, member_with: 13 + " march " + 20025 },
  { name: "Bob", age: 31, member_with: 14 + " february " + 20025 },
  { name: "Alice", age: 29, member_with: 15 + " may " + 20025 },
  { name: "Charlie", age: 33, member_with: 16 + " april " + 20025 },
]);

db.members.insertMany([
  { name: "Max", age: 18, member_with: 17 + " july " + 20025 },
  { name: "Eva", age: 20, member_with: 18 + " august " + 20025 },
  { name: "Liam", age: 22, member_with: 19 + " september " + 20025 },
  { name: "Olivia", age: 24, member_with: 20 + " october " + 20025 },
  { name: "Noah", age: 26, member_with: 21 + " november " + 20025 },
  { name: "Emma", age: 28, member_with: 22 + " december " + 20025 },
  { name: "William", age: 30, member_with: 23 + " january " + 20026 },
  { name: "Ava", age: 32, member_with: 24 + " february " + 20026 },
  { name: "James", age: 34, member_with: 25 + " march " + 20026 },
  { name: "Sophia", age: 36, member_with: 26 + " april " + 20026 },
  { name: "Benjamin", age: 38, member_with: 27 + " may " + 20026 },
  { name: "Isabella", age: 40, member_with: 28 + " june " + 20026 },
  { name: "Lucas", age: 42, member_with: 29 + " july " + 20026 },
  { name: "Mia", age: 44, member_with: 30 + " august " + 20026 },
  { name: "Ethan", age: 46, member_with: 31 + " september " + 20026 },
  { name: "Charlotte", age: 48, member_with: 32 + " october " + 20026 },
]);

function buyBook(name, bookTitle, quantity) {
  const user = db.members.findOne({ name: name });
  if (!user) {
    return console.log("you are not a member");
  }

  const book = db.books.findOne({ title: bookTitle });
  if (!book) {
    return console.log("book not found");
  }

  if (!quantity) {
    return console.log("quantity not found");
  }

  if (book.quantity - quantity < 0) {
    return console.log(
      "It is impossible to buy that many books, we only have " + book.quantity
    );
  }

  book.quantity -= quantity;

  db.orders.insertOne({
    name: name,
    book: bookTitle,
    quantity: quantity,
    date: new Date().toLocaleDateString("uz-UZ"),
  });

  db.books.updateOne(
    { title: bookTitle },
    { $set: { quantity: book.quantity } }
  );

  return console.log("enjoy reading " + bookTitle);
}

console.log(buyBook("Zorro", "Pharaoh", 1));
console.log(buyBook("Zorro", "The Master and Margarita", 1));
console.log(buyBook("Alice", "The Iliad", 2));
console.log(buyBook("Eva", "Crime and Punishment", 5));
console.log(buyBook("John", "1984", 2));
console.log(buyBook("Liam", "One Hundred Years of Solitude", 9));
console.log(buyBook("Noah", "Sense and Sensibility", 15));
console.log(buyBook("Olivia", "1984", 3));
console.log(buyBook("William", "Sense and Sensibility", 2));
console.log(buyBook("Ava", "War and Peace", 10));
console.log(buyBook("James", "Crime and Punishment", 2));
console.log(buyBook("Sophia", "Crime and Punishment", 2));
console.log(buyBook("Benjamin", "War and Peace", 7));
console.log(buyBook("Isabella", "War and Peace", 3));
console.log(buyBook("Lucas", "Fahrenheit 451", 1));
console.log(buyBook("Mia", "Fahrenheit 451", 10));
console.log(buyBook("Ethan", "Heart of a Dog", 10));
console.log(buyBook("Charlotte", "Heart of a Dog", 5));
console.log(buyBook("Zorro", "Crime and Punishment", 1));
console.log(buyBook("Alice", "The Master and Margarita", 10));

db.books.updateMany({ genres: { $type: "string" } }, [
  {
    $set: {
      genres: {
        $map: {
          input: { $split: ["$genres", ","] },
          as: "g",
          in: { $trim: { input: "$$g" } },
        },
      },
    },
  },
]);

async function findBookWithGenre(genre) {
  const books = await db.books.find({ genres: genre }).toArray();
  return books;
}
console.log(findBookWithGenre("satire"));
console.log(findBookWithGenre("dystopian"));

function register(name, age) {
  db.members.insertOne({
    name: name,
    age: age,
    member_with: new Date().toLocaleDateString("uz-UZ"),
  });
  return console.log("you are welcome " + name);
}
console.log(register("Gabriel", 26));

async function findBookWithAuthor(author) {
  const books = await db.books.find({ authors: author }).toArray();
  return books;
}
console.log(findBookWithAuthor("Mikhail Bulgakov"));

async function bookRating() {
  const books = await db.orders.find().toArray();
  let obj = {};
  for (let i = 0; i < books.length; i++) {
    const key = books[i].book;
    const quantity = books[i].quantity || 0;
    obj[key] ? (obj[key] += quantity) : (obj[key] = quantity);
  }
  let mostBuyedBook = "";
  let max = 0;
  for (const key in obj) {
    if (obj[key] > max) {
      max = obj[key];
      mostBuyedBook = key;
    }
  }
  return console.log(
    "the most buyed book is " +
      mostBuyedBook +
      " and it was buyed " +
      max +
      " times \n the entitre rating",
    obj
  );
}
bookRating();

async function sortByAge() {
  const members = await db.members.find().toArray();
  let upto18 = [];
  let upto30 = [];
  let from30 = [];
  let i = 0;
  while (i < members.length) {
    if (members[i].age <= 18) {
      upto18.push(members[i]);
    } else if (members[i].age <= 30) {
      upto30.push(members[i]);
    } else {
      from30.push(members[i]);
    }
    i++;
  }
  const x = members.reduce((sum, a) => sum + a.age, 0) / members.length;
  return console.log(
    {
      "under 18 years old": upto18,
      "up to 30 years old": upto30,
      "over 30 years old": from30,
    },
    "\n and middle age: " + x
  );
}
sortByAge();

async function getMembersQount() {
  const member = await db.members.find().toArray();
  return console.log("members qount: " + member.length);
}
getMembersQount();

async function findMostActiveBuyer() {
  const orders = await db.orders.find().toArray();
  let obj = {};
  for (let i = 0; i < orders.length; i++) {
    const key = orders[i].name;
    const quantity = orders[i].quantity || 0;
    obj[key] ? (obj[key] += quantity) : (obj[key] = quantity);
  }
  let mostBuyedBook = "";
  let max = 0;
  for (const key in obj) {
    if (obj[key] > max) {
      max = obj[key];
      mostBuyedBook = key;
    }
  }
  return console.log(
    "the most active buyer is " +
      mostBuyedBook +
      " and it was buyed " +
      max +
      " times \n the entitre rating",
    obj
  );
}
findMostActiveBuyer();

async function addNewBook(authors, title, year, genres, quantity) {
  if (!authors || !title || !year || !genres || !quantity) {
    return console.log("not enough information");
  }
  
  const existingBook = await db.books.findOne({ title: title });
  const newBook = {
    authors: authors,
    title: title,
    year: year,
    genres: genres,
    quantity: quantity,
  };
  
  if (existingBook) {
    return console.log("this book is already in the library");
  } else {
    db.books.insertOne(newBook);
    return console.log("book added");
  }
}

addNewBook("John Ronald Reuel Tolkien", "The Hobbit", 1937, ["fantasy", "adventure", "epic"], 20);
addNewBook("John Ronald Reuel Tolkien", "The Lord of the Rings", 1954, ["fantasy", "adventure", "epic", "high fantasy"], 35);

buyBook("Zorro", "The Hobbit", 7);