import { Request, Response, NextFunction } from 'express';
import Medico from '../models/medico';
import Paciente from '../models/paciente';

const validateCPF = async (req: Request, res: Response, next: NextFunction) => {
    const { cpf } = req.body;

    // Check if CPF is provided
    if (!cpf) {
        return res.status(400).json({ message: 'CPF é obrigatório' });
    }

    // Basic CPF format validation (11 digits)
    const cpfClean = cpf.replace(/\D/g, '');
    if (cpfClean.length !== 11) {
        return res.status(400).json({ message: 'CPF deve ter 11 dígitos' });
    }

    try {
        // Check if CPF already exists in either table
        const existingMedico = await Medico.findOne({ where: { cpf: cpfClean } });
        const existingPaciente = await Paciente.findOne({ where: { cpf: cpfClean } });

        if (existingMedico || existingPaciente) {
            return res.status(400).json({ message: 'CPF já cadastrado no sistema' });
        }

        next();
    } catch (error) {
        return res.status(500).json({ message: 'Erro ao validar CPF' });
    }
};

export default validateCPF;