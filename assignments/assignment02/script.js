<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Library Management System</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Library Management System</h1>
    <p id="count"></p>
  </header>
  <main>
    <form id="form">
      <h2 id="formTitle">Add a book</h2>
      <label>Title <input name="title" required></label>
      <label>Author <input name="author" required></label>
      <label>Category <input name="category" required></label>
      <label>Year <input name="year" type="number" min="1" required></label>
      <button id="save">Add book</button>
      <button type="button" id="cancel" class="plain" hidden>Cancel</button>
    </form>
    <section>
      <input id="search" type="search" placeholder="Search by title or author" aria-label="Search books">
      <p id="message" role="status"></p>
      <div id="list"></div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>
