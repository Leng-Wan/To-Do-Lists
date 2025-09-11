export function createProject({title})
{
    return {
        id:crypto.randomUUID(),
        title:title,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tasks:[]
    };
}