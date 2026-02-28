import rough from 'roughjs'
export function createRoughContext(context) {
    const {node} = context;
    const rc = rough.svg(node);
    return { ...context, rc };
}