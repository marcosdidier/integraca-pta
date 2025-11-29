import { PrismaClient, User } from '@prisma/client';

const prisma = new PrismaClient();

export class UserRepository {
  async findAll(): Promise<User[]> {
    return await prisma.user.findMany();
  }

  async findById(id: number): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id }
    });
  }

  async create(nome: string, idade: number): Promise<User> {
    return await prisma.user.create({
      data: { nome, idade }
    });
  }

  async update(id: number, nome: string, idade: number): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data: { nome, idade }
    });
  }

  async delete(id: number): Promise<User> {
    return await prisma.user.delete({
      where: { id }
    });
  }
}
