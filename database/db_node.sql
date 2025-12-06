DROP DATABASE IF EXISTS db_node;

CREATE SCHEMA db_node DEFAULT CHARACTER SET utf8;
USE db_node;

-- ==========================
-- TABLA USERS
-- ==========================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  image VARCHAR(255),
  role VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================
-- TABLA CLIENTS
-- ==========================
CREATE TABLE clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  email VARCHAR(150),
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================
-- TABLA CATEGORIES
-- ==========================
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================
-- TABLA PRODUCTS
-- ==========================
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category_id INT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  sku VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
) ENGINE=InnoDB;

-- ==========================
-- TABLA INVENTORY_MOVEMENTS
-- ==========================
CREATE TABLE inventory_movements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  movement_type ENUM('entry', 'exit') NOT NULL,
  quantity INT NOT NULL,
  reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB;

-- ========================================
-- DATOS DE USUARIOS
-- ========================================
INSERT INTO users VALUES 
(null, "Admin", "Sistema", "admin@fitgo.com", "$2b$10$NR8eRuuAB12JoHe81ZYnG.i2/5k/D5TKrxc7Pk74W4rgzADdABM9G", "3100000000", "profile", "admin", NOW(), NOW()),
(null, "Laura", "Salazar", "laura@fitgo.com", "$2b$10$NR8eRuuAB12JoHe81ZYnG.i2/5k/D5TKrxc7Pk74W4rgzADdABM9G", "3001234567", "profile", "chef", NOW(), NOW()),
(null, "Andrés", "Vargas", "andres@fitgo.com", "$2b$10$NR8eRuuAB12JoHe81ZYnG.i2/5k/D5TKrxc7Pk74W4rgzADdABM9G", "3009876543", "profile", "delivery", NOW(), NOW());

-- ========================================
-- DATOS DE CATEGORÍAS (MENÚ FIT)
-- ========================================
INSERT INTO categories VALUES 
(null, "Bowls Fit", "Bowls saludables con proteína y vegetales frescos", NOW(), NOW()),
(null, "Bebidas Detox", "Jugos y smoothies naturales para desintoxicar", NOW(), NOW()),
(null, "Snacks Saludables", "Snacks bajos en calorías y altos en proteína", NOW(), NOW()),
(null, "Postres Light", "Postres bajos en azúcar y calorías", NOW(), NOW()),
(null, "Platos Proteicos", "Comidas altas en proteína para deportistas", NOW(), NOW());

-- ========================================
-- DATOS DE CLIENTES
-- ========================================
INSERT INTO clients VALUES 
(null, "Juliana", "Torres", "juliana@email.com", "3003214567", "Calle 45 #22-10 Bogotá", NOW(), NOW()),
(null, "Pedro", "Ramírez", "pedro@email.com", "3007654321", "Carrera 10 #15-20 Cali", NOW(), NOW()),
(null, "Daniela", "Moreno", "daniela@email.com", "3019876543", "Avenida 80 #65-12 Medellín", NOW(), NOW()),
(null, "Héctor", "Mendoza", "hector@email.com", "3025555555", "Calle 12 #30-15 Barranquilla", NOW(), NOW()),
(null, "Sara", "Gómez", "sara@email.com", "3034444444", "Carrera 7 #15-18 Bucaramanga", NOW(), NOW());

-- ========================================
-- DATOS DE PRODUCTOS (CORREGIDOS: 9 VALORES)
-- ========================================
INSERT INTO products (id, name, description, category_id, price, stock, sku, created_at, updated_at) VALUES 

-- Bowls Fit
(null, "Bowl Pollo Fit", "Pollo a la plancha, quinoa, espinaca, aguacate.", 1, 25000.00, 20, "BOWL-PL-01", NOW(), NOW()),
(null, "Bowl Vegano", "Tofu grillado, arroz integral, garbanzos y kale.", 1, 23000.00, 15, "BOWL-VG-02", NOW(), NOW()),
(null, "Bowl Salmón Omega", "Salmón fresco, espinaca, aguacate y semillas.", 1, 35000.00, 10, "BOWL-SM-03", NOW(), NOW()),

-- Bebidas Detox
(null, "Jugo Verde Detox", "Manzana verde, espinaca, jengibre y limón.", 2, 12000.00, 25, "DRINK-DX-01", NOW(), NOW()),
(null, "Smoothie Proteico", "Banano, proteína whey, almendras.", 2, 15000.00, 18, "DRINK-PR-02", NOW(), NOW()),
(null, "Agua de Coco Natural", "Agua de coco premium sin azúcar añadida.", 2, 8000.00, 30, "DRINK-CO-03", NOW(), NOW()),

-- Snacks Saludables
(null, "Barra de Proteína", "Snack alto en proteína, sabor chocolate.", 3, 7000.00, 50, "SNACK-BR-01", NOW(), NOW()),
(null, "Mix de Nueces", "Almendras, maní, nueces y arándanos.", 3, 9000.00, 40, "SNACK-MX-02", NOW(), NOW()),
(null, "Chips de Kale", "Chips horneados sin aceite, muy crujientes.", 3, 11000.00, 35, "SNACK-KL-03", NOW(), NOW()),

-- Postres Light
(null, "Brownie Keto", "Brownie sin azúcar, hecho con harina de almendras.", 4, 9500.00, 25, "DESSERT-KT-01", NOW(), NOW()),
(null, "Cheesecake Light", "Cheesecake bajo en calorías con frutos rojos.", 4, 14000.00, 20, "DESSERT-CH-02", NOW(), NOW()),

-- Platos Proteicos
(null, "Pechuga BBQ Fit", "Pechuga BBQ con ensalada fresca.", 5, 20000.00, 15, "MEAL-PB-01", NOW(), NOW()),
(null, "Carne Magra Grill", "Carne magra a la parrilla con vegetales.", 5, 28000.00, 12, "MEAL-CG-02", NOW(), NOW());

-- ========================================
-- MOVIMIENTOS DE INVENTARIO
-- ========================================
INSERT INTO inventory_movements VALUES 
(null, 1, "entry", 30, "Ingreso inicial de Bowls de pollo", NOW()),
(null, 2, "entry", 20, "Ingreso inicial de Bowls veganos", NOW()),
(null, 3, "entry", 15, "Ingreso de Bowls de salmón", NOW()),
(null, 4, "entry", 40, "Ingreso jugo detox", NOW()),
(null, 5, "entry", 25, "Ingreso smoothies proteicos", NOW()),
(null, 6, "entry", 50, "Ingreso agua de coco", NOW()),
(null, 7, "entry", 100, "Ingreso barras de proteína", NOW()),
(null, 8, "entry", 60, "Ingreso mix de nueces", NOW()),ñ
(null, 9, "entry", 70, "Ingreso chips de kale", NOW()),
(null, 10, "entry", 35, "Ingreso brownies keto", NOW()),
(null, 11, "entry", 25, "Ingreso cheesecakes", NOW()),
(null, 12, "entry", 30, "Pechuga BBQ", NOW()),
(null, 13, "entry", 20, "Carne magra", NOW()),

-- Salidas
(null, 1, "exit", 5, "Pedido realizado por Juliana", NOW()),
(null, 4, "exit", 3, "Pedido de jugos detox", NOW()),
(null, 7, "exit", 10, "Venta de barras proteína", NOW()),
(null, 10, "exit", 4, "Venta brownies keto", NOW());
