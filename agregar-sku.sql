-- Script para agregar la columna SKU a la tabla products
USE db_node;

-- Agregar la columna sku a la tabla products
ALTER TABLE products ADD COLUMN sku VARCHAR(50) AFTER stock;

-- Verificar que la columna se agregó correctamente
DESCRIBE products;
