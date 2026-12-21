const employeeService = require("../services/employeeService");
const departmentService = require("../services/departmentServices");
const getAllDepartments = async (req, res) => {
    try {
        const departments = await departmentServices.getAllDepartments();

        res.status(200).json({
            message: "Departments fetched successfully",
            departments
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch departments",
            error: error.message
        });
    }
};
const getDepartmentById = async (req, res) => {
    try {
        const { id } = req.params;

        const department = await departmentService.getDepartmentById(id);

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json({
            message: "Department fetched successfully",
            department
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch department",
            error: error.message
        });
    }
};
const getEmployeesByDepartment = async (req, res) => {
    try {
        const { id } = req.params;

        const employees = await employeeService.getEmployeesByDepartment(id);

        return res.status(200).json({
            message: "Employees fetched successfully",
            employees
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch employees by department",
            error: error.message
        });
    }
};
const departmentServices=require("../services/departmentServices");
const createDepartment=async(req,res)=>{
    try{
        const {name,description}=req.body;
        if(!name || name.trim()==""){
            return  res.status(400).json({
                message:" Name is required"
            });
        }
        const department= await departmentServices.createDepartment({
            name,
            description
        });
        res.status(201).json({
            message:"Department Created successfully",
            department
        });
    }
    catch(error){
        res.status(500).json({
            message:"Failed to create department"
        });
        console.log("Create Department Error:", error);
    }
};
const updateDepartment=async(req,res)=>{
    try{
        const {id}=req.params;
        const {name,description}=req.body;
        if (!name || name.trim()===""){
            return res.status(400).json({
                message: "Department name is required"

        });
    }
    const department= await departmentServices.updateDepartment(
        id,
        {name,description}
    );
    res.status(200).json({
            message: "Department updated successfully",
            department
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(500).json({
            message: "Failed to update department",
            error: error.message
        });
    }
};
const deleteDepartment = async (req, res) => {
    try {
        const { id } = req.params;

        await departmentService.deleteDepartment(id);

        res.status(200).json({
            message: "Department deleted successfully"
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(500).json({
            message: "Failed to delete department",
            error: error.message
        });
    }
};

module.exports={
    getAllDepartments,
    createDepartment,
    getDepartmentById,
    getEmployeesByDepartment,
    updateDepartment,
    deleteDepartment
};