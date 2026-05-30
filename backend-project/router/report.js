const db = require('../conn');
const reportRouter = require('express').Router()
reportRouter.get('/report', async (req, res) => {
    const sql = "SELECT c.CarType, c.CarSize, c.DriverName, c.PhoneNumber, sp.ServiceDate, sp.PlateNumber, sp.PackageNumber, pay.AmountPaid, pay.PaymentDate FROM servicepackage sp JOIN car c ON sp.PlateNumber = c.PlateNumber LEFT JOIN payment pay ON pay.RecordNumber = sp.RecordNumber";
    const [get] = await db.query(sql)
    res.status(200).json(get)
})




module.exports = reportRouter