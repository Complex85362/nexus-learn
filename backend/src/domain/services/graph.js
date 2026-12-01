export function getAncestors(conceptId, prerequisitesById){
    const result = [];
    const visited = new Set();

    function walk(id, depth){
        for(const parent of prerequisitesById[id] ?? []){
            if (visited.has(parent)) continue;
            visited.add(parent);
            result.push({id : parent,depth});
            walk(parent, depth+1);
        }
    }
    walk(conceptId,1);
    return result;
}