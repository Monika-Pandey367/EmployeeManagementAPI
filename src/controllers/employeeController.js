const employeeService=require("../services/employeeService");
const createEmployee=async(req,res)=>{
    try{
        const{
            name,
            email,
            phone,
            departmentId,
            joiningDate,
            salary
        }=req.body;
        if (!name || name.trim() === "") {
            return res.status(400).json({
                message: "Employee name is required"
            });
        }

        if (!email || email.trim() === "") {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        if (!phone || !departmentId || !joiningDate || salary === undefined) {
            return res.status(400).json({
                message: "All employee fields are required"
            });
        }

        const employee=await employeeService.createEmployee({
            name,email,phone,departmentId,joiningDate,salary
        });
            res.status(201).json({
            message: "Employee created successfully",
            employee
        });

    }
catch (error) {

    if (error.code === "P2002") {
        return res.status(409).json({
            message: "Email already exists"
        });
    }
    if (error.code === "P2003") {
        return res.status(400).json({
            message: "Invalid department ID"
        });
    }
    res.status(500).json({
        message: "Failed to create employee",
        error: error.message
    });
}
};
const getAllEmployees = async (req, res) => {
    try {
        const { page, limit, search, departmentId,sortBy, order} = req.query;
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (
            (page !== undefined && (!Number.isInteger(pageNumber) || pageNumber < 1)) ||
            (limit !== undefined && (!Number.isInteger(limitNumber) || limitNumber < 1))
        ) {
            return res.status(400).json({
                message: "Page and limit must be positive integers"
            });
        }

        if (limitNumber > 100) {
            return res.status(400).json({
                message: "Limit cannot be greater than 100"
            });
        }
        if (departmentId !== undefined && (!Number.isInteger(Number(departmentId)) || Number(departmentId) <= 0))
             {
            return res.status(400).json({
            message: "Department ID must be a positive integer"
        });
}
        if (sortBy && sortBy !== "salary") {
            return res.status(400).json({
            message: "Invalid sort field. Only salary sorting is allowed"
        });
}

if (order && !["asc", "desc"].includes(order)) {
    return res.status(400).json({
        message: "Order must be either asc or desc"
    });
}
        const employees = await employeeService.getAllEmployees(page, limit,search,departmentId,sortBy, order);
        return res.status(200).json({
        message: "Employees fetched successfully",
        pagination: {
            totalRecords: employees.totalRecords,
            totalPages: employees.totalPages,
            currentPage: employees.currentPage,
            limit: employees.limit
        },
        employees: employees.employees
});
    } 
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees",
            error: error.message
        });
    }
};
const getEmployeeById = async (req, res) => {
    try {
        const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: "Employee ID must be a positive integer"
    });
}

        console.log("Controller reached");
        console.log("Employee ID:", id);

        const employee = await employeeService.getEmployeeById(id);

        console.log("Employee fetched:", employee);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee fetched successfully",
            employee
        });

    } catch (error) {
        console.log("Error:", error);

        return res.status(500).json({
            message: "Failed to fetch employee",
            error: error.message
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
            message: "Employee ID must be a positive integer"
    });
}
        const {
            name,
            email,
            phone,
            departmentId,
            joiningDate,
            salary
        } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                message: "Employee name is required"
            });
        }
        if (!email || email.trim() === "") {
            return res.status(400).json({
                message: "Email is required"
            });
        }
        if (!phone || !departmentId || !joiningDate || salary === undefined) {
            return res.status(400).json({
                message: "All employee fields are required"
            });
        }
        const employee = await employeeService.updateEmployee(id,req.body) 
        return res.status(200).json({
            message: "Employee updated successfully",
            employee
        });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }
        if (error.code === "P2003") {
            return res.status(400).json({
                message: "Invalid department ID"
            });
        }
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        return res.status(500).json({
            message: "Failed to update employee",
            error: error.message
        });
    }
};
const deleteEmployee = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
            message: "Employee ID must be a positive integer"
    });
}
        const employee = await employeeService.deleteEmployee(id);

        return res.status(200).json({
            message: "Employee deleted successfully",
            employee
        });

    } catch (error) {

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(500).json({
            message: "Failed to delete employee",
            error: error.message
        });
    }
};
module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};