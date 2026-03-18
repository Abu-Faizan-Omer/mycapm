import axios  from "axios";
import cds  from "@sap/cds";


 export default cds.service.impl(async function (){
    const {ExternalData} = this.entities;

    this.on('READ',ExternalData,async(req)=>{

        try{
             const response= await axios.get('https://jsonplaceholder.typicode.com/posts')
            return response.data
        }catch(error){
            req.error(500,'Failed to fetch externa data ')
        }
       
    })
})