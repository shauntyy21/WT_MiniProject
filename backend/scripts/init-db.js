require("dotenv").config();
const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/books";

async function main() {
  await mongoose.connect(MONGODB_URI);

  const db = mongoose.connection.db;

  // Database name comes from the URI path (e.g. /books)
  // Ensure collection exists with a JSON schema validator matching the current Mongoose schema.
  const collections = await db.listCollections({ name: "books" }).toArray();

  const validator = {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "author"],
      additionalProperties: true,
      properties: {
        title: { bsonType: "string", description: "Book title" },
        author: { bsonType: "string", description: "Book author" },
        genre: { bsonType: "string", description: "Book genre/category" },
        description: { bsonType: "string", description: "Book description" },
      },
    },
  };

  if (collections.length === 0) {
    await db.createCollection("books", {
      validator,
      validationAction: "warn",
    });
    // eslint-disable-next-line no-console
    console.log("Created collection `books` with schema validator (warn mode).");
  } else {
    await db.command({
      collMod: "books",
      validator,
      validationAction: "warn",
    });
    // eslint-disable-next-line no-console
    console.log("Updated collection `books` schema validator (warn mode).");
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

