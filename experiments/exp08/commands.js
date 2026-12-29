use studentDB

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aman", email: "aman@example.com", age: 19, course: "CSE" },
  { name: "Riya", email: "riya.s@example.com", age: 21, course: "CSE" },
  { name: "Karan", email: "karan@example.com", age: 22, course: "IT" },
  { name: "Neha", email: "neha@example.com", age: 20, course: "ECE" },
  { name: "Sahil", email: "sahil@example.com", age: 23, course: "CSE" }
])

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne({ name: "Aman" }, { $set: { age: 21 } })
db.students.find({ name: "Aman" })

// 4. Delete one student
db.students.deleteOne({ name: "Sahil" })
db.students.find()