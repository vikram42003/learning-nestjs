import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";

@Controller("users")
export class UsersController {
  // GET /users or /users?role=value
  @Get()
  findAll(@Query("role") role?: "INTERN" | "ENGINEER" | "ADMIN") {
    return [role];
  }

  // GET /users/:id
  @Get(":id")
  findOne(@Param("id") id: string) {
    return { message: `The id is ${id}` };
  }

  // POST /users
  @Post()
  create(@Body() body: unknown) {
    console.log(body);
    return body;
  }

  // PATHCH /users/:id
  @Patch(":id")
  update(@Param("id") id: string, @Body() body: object) {
    return { id: `The id is ${id}`, ...body };
  }

  // DELETE /users/:id
  @Delete(":id")
  delete(@Param("id") id: string) {
    return { message: `deleted user with id ${id}` };
  }
}
