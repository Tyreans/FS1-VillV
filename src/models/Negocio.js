import mongoose from "mongoose";

const negocioSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true, trim: true},
        giro :{type: String, default: 'General'},
        municipio:{
            type: String,
            required: true,
            enum: ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros', 'Fco. I. Madero, Coah', 'San Pedro de las Colonias','Mapimi',
                    'Tlahualilo', 'Cuencamé', 'Fco. I. Madero, Dgo', 'Viesc', 'San Pedro del Gallo']
        },
        telefono: String,
        descripcion: String,
        activo: { type: Boolean, default: true}
    },
    {timestamp: true} //createdAt, updatedAt
);

export default mongoose.model('Negocio', negocioSchema);