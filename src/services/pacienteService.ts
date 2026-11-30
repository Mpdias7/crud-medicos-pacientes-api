import { Paciente } from '../models';

export class PacienteService {
    async listar() {
        return await Paciente.findAll();
    }

    async buscarPorId(id: string) {
        return await Paciente.findByPk(parseInt(id));
    }

    async buscarPorNome(nome: string) {
        return await Paciente.findAll({
            where: {
                nome: {
                    [require('sequelize').Op.iLike]: `%${nome}%`
                }
            }
        });
    }

    async cadastrar(data: any) {
        return await Paciente.create({
            nome: data.nome,
            cpf: data.cpf,
            data_nascimento: data.data_nascimento, 
            plano: data.plano,
            telefone: data.telefone, 
            email: data.email,       
        });
    }

    async atualizar(id: string, data: any) {
        const paciente = await this.buscarPorId(id);
        if (paciente) {
            return await paciente.update(data);
        }
        throw new Error('Paciente não encontrado');
    }

    async excluir(id: string) {
        const paciente = await this.buscarPorId(id);
        if (paciente) {
            await paciente.destroy();
            return true;
        }
        throw new Error('Paciente não encontrado');
    }
}

export default PacienteService;