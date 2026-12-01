import { getAncestors } from "../../domain/services/graph.js";

export class GetAncestorsUseCase{
    constructor(conceptRepository){
        this.conceptRepository= conceptRepository;
    }

    async execute(conceptId){
        const map = await this.conceptRepository.getPrerequisiteMap();
        return getAncestors(conceptId, map);
}
}