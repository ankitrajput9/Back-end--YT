import express from "express"
const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.get("/api/jokes",(req,res)=>{
  const jokes = [
  {
    id: 1,
    title: "Programming Life",
    content: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 2,
    title: "Debugging",
    content: "Debugging is like being a detective in a crime movie where you are also the murderer."
  },
  {
    id: 3,
    title: "JavaScript Love",
    content: "I told my JavaScript code a joke… but it didn’t react."
  },
  {
    id: 4,
    title: "Frontend Pain",
    content: "Frontend developers spend 90% of their time fixing alignment and 10% pretending it was intentional."
  },
  {
    id: 5,
    title: "Backend Reality",
    content: "Backend developers don’t fear the dark… they fear undefined."
  },
  {
    id: 6,
    title: "College Life",
    content: "I studied for the exam, but the exam studied something else."
  },
  {
    id: 7,
    title: "Engineer Logic",
    content: "Engineers don’t solve problems, they just create new ones with better documentation."
  },
  {
    id: 8,
    title: "Deadline",
    content: "A deadline is just a suggestion… until it’s today."
  },
  {
    id: 9,
    title: "React Developer",
    content: "React developers don’t argue, they just re-render their opinions."
  },
  {
    id: 10,
    title: "Bug Fix",
    content: "The bug disappeared when I showed it to someone else."
  }
];
res.send(jokes)


})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
