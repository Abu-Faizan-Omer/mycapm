const cds = require('@sap/cds')
module.exports = cds.service.impl(function () {
    this.on('WOKER', async () => {
    try {
        let dbQuery = ' Call "WOKER"( )'
        let result = await cds.run(dbQuery, { })
        cds.log().info(result)
        return true
    } catch (error) {
        cds.log().error(error)
        return false
    }
    })
})

// const cds = require('@sap/cds');
// const { WorkerService } = cds.services;

// module.exports = (srv) => {
//     srv.on('getWorkerByCurrency', async (req) => {
//         const { CURR_IP } = req.data;  // Action parameter
        
//         // Procedure ko call karte hue data fetch karna
//         try {
//             let result = await cds.tx(req).run(`
//                 CALL "WOKER"(:CURR_IP);
//             `, { CURR_IP });
//             cds.log().info(result);
//             return result;  // Procedure se return data
//         } catch (error) {
//             cds.log().error(error);
//             return [];  // Agar error aaye toh empty array return karein
//         }
//     });
// };