const MUNICIPIOS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros', 'Fco. I. Madero, Coah', 'San Pedro de las Colonias','Mapimi',
    'Tlahualilo', 'Cuencamé', 'Fco. I. Madero, Dgo', 'Viesc', 'San Pedro del Gallo'];

export function validarNegocio(req, res, next){
    const{nombre, municipio} = req.body || {};
    if(!nombre || !municipio){
        return res.status(400).json({error: 'nombre y municipio son obligatorios'});
    }
    if(!MUNICIPIOS.includes(municipio)){
        return req.status(400).json({
            error: `municipio inválido. Utiliza: ${MUNICIPIOS.join(', ')}`
        });
    }
    next();
}