import { createObjectCsvWriter } from "csv-writer"
import prompt from "prompt"

prompt.start()
prompt.message =""

const csvWriter = createObjectCsvWriter({
    path:"./contact.csv",
    append:true,
    header: [
        {id: "name", title:"Name"},
        {id:"number", title:"Number"},
        {id:"email", title:"Email"},
        {id:"createdAt", title:"Created At"}
    ],
})



class Person {
    constructor(name="", number="", email=""){
        this.name = name
        this.number = number
        this.email = email
        this.createdAt = Date().toString()
    }

    async saveToCSV(){
        try{
            const {name, number, email, createdAt} = this;
            await csvWriter.writeRecords([{name,number, email, createdAt}]);
            console.log(`${name} Saved!`)
        }catch(e){
            console.error("Error saving contact", e)
        }
    }
}

const recApp = async() =>{
    const question = [
        {name:"name", description:"Contact Name"},
        {name:"number", description:"Contact Number"},
        {name:"email", description:"Contact Email"}
    ];

    let responses = await prompt.get(question);

    while (responses.name =="" || responses.number =="" || responses.email == ""){
        console.log("Name or Number or Email cannot be Empty")
        const responses = await prompt.get(question)
    }

    while(isNaN(responses.number)){
        console.log("PLease enter a valid phone number")
        const result = await prompt.get(question[1])
        responses.number = result.number.trim()
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    while(!emailRegex.test(responses.email)){
   
        console.log("Please Enter a valid email")
        const result = await prompt.get(question[2])
        responses.email = result.email.trim()
    }

    const person = new Person(responses.name, responses.number, responses.email)
    await person.saveToCSV()

    const again  = await prompt.get([
        {name:"continueCheck", description:"Continue? [y to continue]"},
    ])
    if (again.continueCheck.toLowerCase() ==="y") await recApp()
   
}

recApp()











// import {writeFileSync, appendFileSync} from 'fs'
// import {createInterface} from 'readline'


// const readline = createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// const readlineAsync = (msg) => 
//     new Promise((res)=> readline.question(msg,res))

// class Person {
//     constructor(name ="", number="", email=""){
//         this.name = name
//         this.number = number
//         this.email =email
//     }

//     saveToCsv(){
//         const content = `${this.name},${this.number},${this.email}\n`
//         try{
//             appendFileSync("./contact.csv", content);
//             console.log(`${this.name} saved to memory.`)
//         }catch(e){
//             console.log(e)
//         }
//     }
// }


// const launch = async() =>{
//     let go = true;
//     while(go){
//         const name = await readlineAsync("Contact Name: ")
//         const number = await readlineAsync("Contact Number: ")
//         const email = await readlineAsync("Contact Email: ")
        
//         const person = new Person(name,number,email)
//         person.saveToCsv()

//         const res = await readlineAsync("Continue? [y to continue]: ")
//         go = res.toLowerCase() === "y"
//     }

//     readline.close()
// }


// launch()

// created an interface from readline to get input and output
