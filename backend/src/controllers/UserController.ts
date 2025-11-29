import { Request, Response } from 'express';
import { UserRepository } from '../repositories/UserRepository';

export class UserController {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  getAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.userRepository.findAll();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar usuários' });
    }
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const user = await this.userRepository.findById(id);
      
      if (!user) {
        res.status(404).json({ error: 'Usuário não encontrado' });
        return;
      }
      
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar usuário' });
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const { nome, idade } = req.body;
      
      if (!nome || !idade) {
        res.status(400).json({ error: 'Nome e idade são obrigatórios' });
        return;
      }
      
      const user = await this.userRepository.create(nome, idade);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar usuário' });
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const { nome, idade } = req.body;
      
      if (!nome || !idade) {
        res.status(400).json({ error: 'Nome e idade são obrigatórios' });
        return;
      }
      
      const user = await this.userRepository.update(id, nome, idade);
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar usuário' });
    }
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      await this.userRepository.delete(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Erro ao deletar usuário' });
    }
  };
}
