
// import { include_external_entities_in } from "@sap/cds/lib/dbs/cds-deploy";
// import { SELECT } from "@sap/cds/lib/ql/cds-ql";

export default srv =>{
    srv.on('getHighestSalary',async ()=>{
        try{
            const {worker} = cds.entities('india.db.master');

            //fetch the worker with highest salary
            const highestSalaryWorker= await cds.run(SELECT.one `salaryAmount as highestSalary`
            .from(worker)
            .orderBy `salaryAmount DESC`)

            if(highestSalaryWorker){
                return highestSalaryWorker.highestSalary;
            }else{
                return null
            }

        }catch(error){
            console.error(`Error in fetching the highest Salary :`,error);
            return null;
        }
    } )
}