import { Injectable } from "@nestjs/common";
import { DatabaseService } from "src/database/database.service";
import { Prisma } from "generated/prisma";

@Injectable()
export class EmployeesService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.databaseService.prisma.employee.create({ data: createEmployeeDto });
  }

  async findAll(role?: "INTERN" | "ENGINEER" | "ADMIN") {
    return this.databaseService.prisma.employee.findMany(role ? { where: { role } } : undefined);
  }

  async findOne(id: number) {
    return this.databaseService.prisma.employee.findUnique({ where: { id } });
  }

  async update(id: number, updateEmployeeDto: Prisma.EmployeeUpdateInput) {
    return this.databaseService.prisma.employee.update({
      where: { id },
      data: updateEmployeeDto,
    });
  }

  async remove(id: number) {
    return this.databaseService.prisma.employee.delete({ where: { id } });
  }
}
