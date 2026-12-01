import { JsonConceptRepository } from "../infrastructure/persistence/jsonConceptRepository.js";
import { GetAncestorsUseCase } from "../application/use-cases/getAncestorsUseCase.js";

const repository = new JsonConceptRepository(
    new URL("../../../content/concepts.json", import.meta.url)
);

const useCase = new  GetAncestorsUseCase(repository);

console.table(await useCase.execute("transitive-dependency"));