import cds from "@sap/cds";
//import { UPDATE } from "@sap/cds/lib/ql/cds-ql";
//import { INSERT } from "@sap/cds/lib/ql/cds-ql";
//import { results } from "@sap/cds/lib/utils/cds-utils";
// import  { SELECT } from "@sap/cds/lib/ql/cds-ql";
const {worker} = cds.entities("india.db.master");

export const NewCQLService= function(srv){
    //READ Data from worker table
    srv.on("READ","readworker",async(req,res)=>{
        var result=[]
        result =await cds.tx(req).run(SELECT.from(worker).where({ "firstName": "Saurabh"}))//CQL query
        return result;
    })

    //Create
    srv.on("INSERT","insertworker",async(req,res)=>{
        try{
             let returnData=await cds.transaction(req).run([
            INSERT.into(worker).entries([req.data])
         ])
         return returnData
        }
        catch(err){
            req.error(500,"Below erroe occured")
        }
    })
    //update
    srv.on("UPDATE","updateworker",async(req,res)=>{
        try{
            let updatedata=await cds.tx(req).run([
                UPDATE(worker).set({firstName:req.data.firstName}).where({ID:req.data.ID}),
                UPDATE(worker).set({lastName:req.data.lastName}).where({ID:req.data.ID})
            ])
            return updatedata
        }catch(err){
            req.error(500,"Error Occured!")
        }
    })
    
    //DELETE
    srv.on("DELETE","deleteworker",async(req,res)=>{
        try{
            let returndata=await cds.transaction(req).run([
                DELETE.from(worker).where(req.data)
            ])

        }catch(err){
            req.error(500,"Error Occured!")
        }
    })

}

