import { readFile } from "node:fs/promises";

export class JsonConceptRepository{
    constructor(fileLocation) {
        this.fileLocation = fileLocation;
        }

    async getPrerequisiteMap(){
        const data = JSON.parse(await readFile(this.fileLocation, "utf8"));
        const map=[]
        for (const concept of data.concepts){
            map[concept.id]=concept.prerequisites;
        }
        return map;
    }
    
}
