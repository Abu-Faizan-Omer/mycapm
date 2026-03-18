// const cdsCompile = require("@sap/cds/lib/compile/cds-compile");
// const { raw } = require("express");
// const req = require("express/lib/request");

export default cds.service.impl(async function() {
    const {Worker}= this.entities;

    this.on('hike',async req=>{             //hike=action
        const{ID}= req.data;
        if(!ID){
            return req.reject(400,'ID is required')
        }
        console.log(`Received request to increment salary for worker with ID : ${ID}`)
        //Start New Transaction 
        const tx= cds.tx(req)
        try{
            //Retrive the current  salary amount of Worker
            const workers = await tx.read(Worker).where({ID : ID})

            if(!workers || workers.length===0){
                await tx.rollback()
                return req.reject(404,`Worker with ID : ${ID} not found`)
            }
            const currentSalary= workers[0].salaryAmount
            console.log(`Current salary of worker with ID ${ID} is ${currentSalary}`)

        //Update opeation for increment salary by 20000
        const result = await tx.update(Worker).set({salaryAmount : currentSalary + 20000})
        .where({ID  : ID})
        if(result === 0)
        {
            await tx.rollback()
            return req.reject(500,`Failed to retrive updata worker`)
        }
        //Commit the transaction
        await tx.commit()
        console.log(`Updated worker with ID: ${ID} is retrived Successfully`)

        return req.reply({message : "Incremented"  , Worker : workers[0]})
        }catch(error){
            //Rollback the transaction in case of error 
            console.error("Error during hike action :",error)
            try{
                await tx.rollback()
            }catch(RollbackError){
                console.error("Rollback is failed:",RollbackError)
            }
            return req.reject(500,`Error : ${error.message}`);
        }
        

    })
})