import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "../../generated/prisma/index.js";
import { withAccelerate } from "@prisma/extension-accelerate";
import "dotenv/config";

@Injectable()
export class DatabaseService implements OnModuleInit {
  prisma = new PrismaClient({
    accelerateUrl: process.env.DATABASE_URL,
  }).$extends(withAccelerate());

  async onModuleInit() {
    await this.prisma.$connect();
  }
}
