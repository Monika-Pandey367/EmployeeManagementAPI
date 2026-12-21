const express=require("express");
const app=express();
const PORT=3000;
const departmentRoutes=require("./routes/departmentRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
app.use(express.json());
app.use("/departments",departmentRoutes)
app.use("/employees", employeeRoutes);
app.get('/',(req,res)=>{
    res.send("API is running");
});
app.listen(PORT, ()=>{
    console.log(`server running on port ${PORT}`);
})