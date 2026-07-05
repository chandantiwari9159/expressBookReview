# Express Book Review - Online Bookstore

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:5000`

## Testing with curl (for assignment tasks)

### Task 1 - Confirm fork
```bash
curl -s https://api.github.com/repos/<your-username>/expressBookReview
```
Check that `"fork": true` and `"parent"` points to `ibm-developer-skills-network/expressBookReview`.

### Task 2 - Get all books
```bash
curl -s http://localhost:5000/
```

### Task 3 - Get book by ISBN
```bash
curl -s http://localhost:5000/isbn/1
```

### Task 4 - Get book by author
```bash
curl -s http://localhost:5000/author/Jane%20Austen
```

### Task 5 - Get book by title
```bash
curl -s http://localhost:5000/title/Fairy%20tales
```

### Task 6 - Get book review
```bash
curl -s http://localhost:5000/review/1
```

### Task 7 - Register a new user
```bash
curl -s -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"chandan","password":"pass123"}'
```

### Task 8 - Login
```bash
curl -s -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"username":"chandan","password":"pass123"}'
```

### Task 9 - Add/update a review (use the same cookie jar from login)
```bash
curl -s -X PUT "http://localhost:5000/customer/auth/review/1?review=Amazing%20book" \
  -b cookies.txt
```

### Task 10 - Delete a review
```bash
curl -s -X DELETE "http://localhost:5000/customer/auth/review/1" \
  -b cookies.txt
```

## Notes
- `-c cookies.txt` saves the session cookie after login.
- `-b cookies.txt` sends that cookie on subsequent authenticated requests.
- Replace ISBN/author/title values with ones that exist in `booksdb.js`.
- For Task 11, submit the GitHub URL of `router/general.js` after pushing to your repo.
