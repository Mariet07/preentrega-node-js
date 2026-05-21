// index.js - Desarrollado conforme a los requerimientos del CLI

const metodo = process.argv[2];     // Evaluará "GET", "POST", "DELETE" exactamente
const endpoint = process.argv[3];   // Evaluará "products", "products/7", etc.

const BASE_URL = 'https://fakestoreapi.com';

async function main() {
    if (!metodo || !endpoint) {
        console.log('❌ Error: Faltan comandos. Ej: npm run start GET products');
        return;
    }

    // Separamos el endpoint por la barra '/' usando split 
    const partes = endpoint.split('/');
    const recurso = partes[0]; 
    const id = partes[1];      

    try {
        // --- CASO 1: OBTENER PRODUCTOS (GET) ---
        if (metodo === 'GET' && recurso === 'products') {
            const urlFinal = id ? `${BASE_URL}/products/${id}` : `${BASE_URL}/products`;
            const response = await fetch(urlFinal);
            const data = await response.json();
            console.log(data); // Imprime directo 
        }
        
        // --- CASO 2: CREAR PRODUCTO (POST) ---
        else if (metodo === 'POST' && recurso === 'products') {
            const title = process.argv[4] || 'Producto Nuevo';
            const price = process.argv[5] || '0';
            const category = process.argv[6] || 'general';

            const response = await fetch(`${BASE_URL}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.trim(),
                    price: parseFloat(price),
                    description: 'Creado desde CLI',
                    category: category.trim(),
                    image: 'https://pravatar.cc'
                })
            });
            const data = await response.json();
            console.log(data);
        }
        
        // --- CASO 3: ELIMINAR PRODUCTO (DELETE) ---
        else if (metodo === 'DELETE' && recurso === 'products') {
            if (!id) return;
            const response = await fetch(`${BASE_URL}/products/${id}`, {
                method: 'DELETE'
            });
            const data = await response.json();
            console.log(data);
        }

    } catch (error) {
        console.error('💥 Error:', error.message);
    }
}

main();
