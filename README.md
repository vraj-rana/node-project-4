# 📚 Book Store Management System

A full-stack CRUD application built with Node.js, Express.js, MongoDB (Mongoose), Multer, and EJS, styled with Bootstrap 5 and custom CSS.

# Code Walkthrough
https://drive.google.com/file/d/1ImELd_vejJGOSygGZqczbQZU-tZDKsjv/view?usp=sharing

## Project Structure

```
project/
├── config/
│   └── db.js              # Mongoose connection
├── models/
│   └── bookModel.js         # Book schema
├── public/
│   ├── style.css              # index.ejs styling
│   ├── view.css                 # view.ejs styling
│   ├── single-book.css            # single-book.ejs styling
│   └── uploads/                     # uploaded cover images
├── views/
│   ├── index.ejs           # add book form
│   ├── view.ejs             # all books grid
│   ├── single-book.ejs        # book detail page
│   ├── edit.ejs                  # edit book form
│   └── error.ejs                   # 404 / server error page
├── index.js               # app entry point, all routes
└── package.json
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally on the default port, or set a `MONGO_URI` environment variable pointing at your own instance (e.g. MongoDB Atlas):
   ```bash
   export MONGO_URI="mongodb+srv://<user>:<password>@<cluster-url>/bookstore_db"
   ```
   By default the app connects to `mongodb://127.0.0.1:27017/bookstore_db`.

3. Start the server:
   ```bash
   npm start
   ```

4. Open **http://localhost:3000**

## Routes

| Method | Route              | Description                                      |
|--------|--------------------|---------------------------------------------------|
| GET    | `/`                | Render the "add book" form                        |
| POST   | `/add-book`        | Save a new book (with optional cover image)        |
| GET    | `/view-books`      | List all books as Bootstrap cards                  |
| GET    | `/single-book/:id` | Show one book's details, or `error.ejs` if missing |
| GET    | `/edit-book/:id`   | Show the edit form pre-filled with current values  |
| POST   | `/update-book/:id` | Update a book; replaces cover image if a new one is uploaded, deleting the old file |
| GET    | `/delete-book/:id` | Delete a book and its cover image file             |

## Notes

- Uploaded cover images are validated to `.jpg`, `.jpeg`, `.png`, and `.webp`, capped at 5MB, and saved to `public/uploads/` with a unique filename.
- When a book is updated with a new cover, or deleted entirely, the old image file is removed from disk with `fs.unlinkSync` so `public/uploads/` doesn't accumulate orphaned files.
- 404s (unknown routes, missing book IDs) and unexpected server errors both render `error.ejs`.
- This app was tested with Express, Multer, and EJS wiring in isolation (routing logic, file upload config, and every view rendering with mock data) since this environment doesn't have a MongoDB server available. Point it at your own local MongoDB or Atlas cluster to exercise the full database flow end to end.

## Next Steps

- Add server-side and client-side validation on the forms
- Add search/filter by category or author
- Add pagination on `/view-books`
- Add authentication so books belong to specific users
