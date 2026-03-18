const mysrv=function (srv){
    srv.on('myFunc' ,(req,res)=>{
        return 'Welcome' + req.data.msg;
    })

    srv.on('sayMyName', (req,res)=>{
        return 'Hello My name is ' + req.data.name;
    })
}
 


// module.exports=mysrv

// const mysrv=function (srv){
//     srv.on('myFunc' ,(req,res)=>{
//         return 'Welcome' + req.data.msg;
//     })
// }
//  const myname=function (srv){
//     srv.on('sayMyName', (req,res)=>{
//         return 'Hello My name is ' + req.data.name;
//     })
//  }

export default mysrv;
