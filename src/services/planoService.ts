import { Plano } from '../models';

export class PlanoService {
    async listar() {
        return await Plano.findAll();
    }

    async buscarPorId(id: string) {
        return await Plano.findByPk(parseInt(id));
    }

    async cadastrar(data: any) {
        return await Plano.create({
            nome: data.nome,
            valor: data.valor, 
            descricao: data.descricao,
            codigo: data.codigo,       
        });
    }

    async atualizar(id: string, data: any) {
        const plano = await this.buscarPorId(id);
        if (plano) {
            return await plano.update(data);
        }
        throw new Error('Plano não encontrado');
    }

    async excluir(id: string) {
        const plano = await this.buscarPorId(id);
        if (plano) {
            await plano.destroy();
            return true;
        }
        throw new Error('Plano não encontrado');
    }
}

export default PlanoService;