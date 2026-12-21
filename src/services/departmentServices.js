const prisma= require("../config/prisma");
const createDepartment= async(departmentData)=>{
    const department=await prisma.department.create({
        data:{
            name: departmentData.name,
            description: departmentData.description

        }
    });
    return department;
};
const getDepartmentById = async (id) => {
    const department = await prisma.department.findUnique({
        where: {
            id: Number(id)
        }
    });
    return department;
};
const getAllDepartments = async () => {
    const departments = await prisma.department.findMany();

    return departments;
};
const updateDepartment=async(id,departmentData)=>{
    const department=await prisma.department.update({
        where:{
            id:Number(id)
        },
        data:{
            name:departmentData.name,
            description:departmentData.description
        }
    });
    return department;
}
const deleteDepartment=async(id)=>{
    const department=await prisma.department.delete({
        where:{
            id:Number(id)
        }
    });
    return department;
}
module.exports={
    createDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment
};