import { Medico } from '../models';

export class MedicoService {
    async listar(plano?: string) {
        const where: any = {};
        if (plano) {
            where.plano = plano;
        }
        return await Medico.findAll({ where });
    }

    async buscarPorId(id: string) {
        return await Medico.findByPk(parseInt(id));
    }


    async cadastrar(data: any) {
        return await Medico.create({
          nome: data.nome,
          cpf: data.cpf,
          crm: data.crm,
          data_nascimento: data.data_nascimento, 
          plano: data.plano,
        });
      }
      

    async atualizar(id: string, data: any) {
        const medico = await Medico.findByPk(parseInt(id));
        if (medico) {
            return await medico.update(data);
        }
        throw new Error('Médico não encontrado');
    }

    async excluir(id: string) {
        const medico = await Medico.findByPk(parseInt(id));
        if (medico) {
            await medico.destroy();
            return true;
        }
        throw new Error('Médico não encontrado');
    }
}

export default MedicoService;