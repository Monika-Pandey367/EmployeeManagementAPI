const prisma=require("../config/prisma");
const createEmployee=async(employeeData)=>{
    console.log("Joining Date received:", employeeData.joiningDate);
    const date = new Date(employeeData.joiningDate);
    const employee=await prisma.employee.create({
        data:{
            name:employeeData.name,
            email:employeeData.email,
            phone:(employeeData.phone),
            departmentId:Number(employeeData.departmentId),
            joiningDate:date,
            salary:employeeData.salary
        }
    });
    return employee;
}
const getAllEmployees=async(page,limit,search,departmentId,sortBy, order)=>{
    page=Number(page)||1;
    limit=Number(limit)||10;
    const skip=(page-1)*limit;
    const where = {};

if (search) {
    search=search.trim();
    where.OR = [
        {
            name: {
                contains: search,
                mode: "insensitive"
            }
        },
        {
            email: {
                contains: search,
                mode: "insensitive"
            }
        }
    ];
}

if (departmentId) {
    where.departmentId = Number(departmentId);
}
    const totalRecords = await prisma.employee.count({
    where: where
});
    const totalPages = Math.ceil(totalRecords / limit);
    const employees=await prisma.employee.findMany({
        where: where,
        skip:skip,
        take:limit,
        orderBy:sortBy==="salary"?{
            salary:order==="desc"?"desc":"asc"
        }:undefined,
        include:{
            department:true
        }
    });
return {
    employees,
    totalRecords,
    totalPages,
    currentPage:page,
    limit
};};
const getEmployeeById=async(id)=>{
    const employee=await prisma.employee.findUnique({
        where:{
            id:Number(id)
        },
        include:{
            department:true
        }
    });
    return employee;
};
const getEmployeesByDepartment = async (departmentId) => {
    const employees = await prisma.employee.findMany({
        where: {
            departmentId: Number(departmentId)
        },
        include: {
            department: true
        }
    });

    return employees;
};
const updateEmployee = async (id, employeeData) => {
    const employee = await prisma.employee.update({
        where: {
            id: Number(id)
        },
        data: {
            name: employeeData.name,
            email: employeeData.email,
            phone: employeeData.phone,
            departmentId: Number(employeeData.departmentId),
            joiningDate: new Date(employeeData.joiningDate),
            salary: employeeData.salary
        },
        include: {
            department: true
        }
    });
    return employee;
};
const deleteEmployee = async (id) => {
    const employee = await prisma.employee.delete({
        where: {
            id: Number(id)
        }
    });

    return employee;
};
module.exports={
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    getEmployeesByDepartment,
    updateEmployee,
    deleteEmployee
};