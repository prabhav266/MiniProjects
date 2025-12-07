const prompt = require("prompt-sync")()
const fs = require("fs")

function loadQuestions(){
    try{
        const data = fs.readFileSync("questions.json","utf8")
        const questions = JSON.parse(data).questions
        return questions
    }catch(e){
        console.log("Error occured loading file", e)
        return []
    }
}

function getRandQues(questions,numQuestions){
    if(numQuestions>questions.length){
        numQuestions = questions.length
    }

    const shuffled = questions.sort(()=>{
        return 0.5 - Math.random()
    })
    return shuffled.slice(0,numQuestions)
}

function askQ(question){
    console.log(question.question)
    for(let i=0;i<question.options.length;i++){
        const option = question.options[i]
        console.log(`${i+1}.${option}`)
    }
    const choice = parseInt(prompt("Enter the answer number: "))

    if(isNaN(choice)||choice<1||choice>question.options.length){
        console.log("Invalid option chosen!")
        return false
    }
    const choiceValue = question.options[choice-1]
    return choiceValue === question.answer
}
const numQuestions = parseInt(prompt("Enter the number of questions: "))
const questions = loadQuestions()
const randomQuestions = getRandQues(questions,numQuestions)

let correct = 0
const startTime = Date.now()

for(let question of randomQuestions){
    const isCorrect = askQ(question)
    console.log()
    if(isCorrect){
        console.log("Correct Answer!!!")
        correct++
    }else{
        console.log("Wrong Answer...The correct answer is", question.answer)
    }
}

const totalTime = Date.now() - startTime
console.log("Correct Answers In Total: ", correct)
console.log("Time Taken: ",totalTime)
console.log("Score: ",Math.round((correct/numQuestions)*100)+"%")